"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayGoodbye = void 0;
const sayGoodbye = (req, res) => {
    const { name } = req.query;
    if (!name || typeof name !== "string") {
        res.status(400).json({
            error: "name query parameter is required and must be a string",
        });
        return;
    }
    res.status(200).json({
        farewell: `Goodbye, ${name}`,
    });
};
exports.sayGoodbye = sayGoodbye;
//# sourceMappingURL=goodbyeController.js.map