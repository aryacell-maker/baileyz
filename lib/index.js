import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#a855f7")(`
██╗  ██╗███████╗███╗   ██╗ █████╗
╚██╗██╔╝██╔════╝████╗  ██║██╔══██╗
 ╚███╔╝ █████╗  ██╔██╗ ██║███████║
 ██╔██╗ ██╔══╝  ██║╚██╗██║██╔══██║
██╔╝ ██╗███████╗██║ ╚████║██║  ██║
╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚═╝  ╚═╝
`));

const divider  = chalk.hex("#9333ea")("─".repeat(40));
const dividerB = chalk.hex("#6b21a8")("─".repeat(40));

console.log(divider);
console.log(chalk.hex("#e879f9").bold("  X for Xen4"));
console.log(chalk.hex("#c084fc")("  WhatsApp Baileys Library Private"));
console.log(divider + "\n");

console.log(
  chalk.hex("#a78bfa")("  Version  ") +
  chalk.hex("#f0abfc").bold(": 4.0.1")
);
console.log(
  chalk.hex("#818cf8")("  Library  ") +
  chalk.hex("#c7d2fe").bold(": Xen4 Baileyz")
);
console.log(
  chalk.hex("#34d399")("  Runtime  ") +
  chalk.hex("#6ee7b7").bold(": Node " + process.version)
);
console.log(
  chalk.hex("#f97316")("  Platform ") +
  chalk.hex("#fdba74").bold(": " + process.platform + " (" + process.arch + ")")
);
console.log(
  chalk.hex("#facc15")("  Github   ") +
  chalk.hex("#fef08a").bold(": github.com/aryacell")
);
console.log(
  chalk.hex("#38bdf8")("  Telegram ") +
  chalk.hex("#7dd3fc").bold(": @graveesix")
);
console.log(
  chalk.hex("#fb7185")("  Started  ") +
  chalk.hex("#fda4af")("  " + new Date().toLocaleString())
);
console.log(dividerB + "\n");
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
