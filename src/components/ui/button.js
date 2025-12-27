"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = exports.buttonVariants = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = __importStar(require("react"));
const buttonVariants = (variant = "default", size = "default") => {
    const base = "inline-flex items-center justify-center rounded-md transition-colors focus:outline-none";
    const variants = {
        default: "bg-blue-600 text-white hover:bg-blue-700",
        ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-50"
    };
    const sizes = {
        default: "px-4 py-2 text-sm",
        icon: "p-2"
    };
    return [base, variants[variant], sizes[size]].filter(Boolean).join(" ");
};
exports.buttonVariants = buttonVariants;
exports.Button = React.forwardRef(function Button({ variant = "default", size = "default", className, ...props }, ref) {
    const classes = [(0, exports.buttonVariants)(variant, size), className].filter(Boolean).join(" ");
    return (0, jsx_runtime_1.jsx)("button", { ref: ref, className: classes, ...props });
});
