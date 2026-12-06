import * as boom_1 from '@hapi/boom'
import * as WABinary_1 from '../WABinary/index.js'

export const wMexQuery = (variables, queryId, query, generateMessageTag) => {
	return query({
		tag: 'iq',
		attrs: {
			id: generateMessageTag(),
			type: 'get',
			to: WABinary_1.S_WHATSAPP_NET,
			xmlns: 'w:mex'
		},
		content: [
			{
				tag: 'query',
				attrs: { query_id: queryId },
				content: Buffer.from(JSON.stringify({ variables }), 'utf-8')
			}
		]
	})
}

export const executeWMexQuery = async (variables, queryId, dataPath, query, generateMessageTag) => {
	const result = await wMexQuery(variables, queryId, query, generateMessageTag)
	const child = WABinary_1.getBinaryNodeChild(result, 'result')

	if (child?.content) {
		let data
		try {
			const raw = typeof child.content === 'string' ? child.content : Buffer.from(child.content).toString('utf-8')
			data = JSON.parse(raw)
		} catch (e) {
			throw new boom_1.Boom('Failed to parse mex response', { statusCode: 500, data: result })
		}

		if (Array.isArray(data?.errors) && data.errors.length > 0) {
			const errorMessages = data.errors.map(err => err?.message || 'Unknown error').join(', ')
			const firstError = data.errors[0]
			const errorCode = firstError?.extensions?.error_code || 400
			throw new boom_1.Boom(`GraphQL server error: ${errorMessages}`, { statusCode: errorCode, data: firstError })
		}

		let response = dataPath ? data?.data?.[dataPath] : data?.data

		// Cadangan: kalau nama dataPath berubah, ambil key pertama yang ada
		if ((response === undefined || response === null) && dataPath && data?.data && typeof data.data === 'object') {
			const keys = Object.keys(data.data)
			if (keys.length === 1) response = data.data[keys[0]]
		}

		if (typeof response !== 'undefined' && response !== null) {
			return response
		}
	}

	const action = (dataPath || '').startsWith('xwa2_')
		? dataPath.substring(5).replace(/_/g, ' ')
		: (dataPath || 'query').replace(/_/g, ' ')
	throw new boom_1.Boom(`Failed to ${action}, unexpected response structure.`, { statusCode: 400, data: result })
}
