import { TextDecoder, TextEncoder } from "util";
import "@testing-library/jest-dom";

// jsdom omits these globals, which react-dom/server requires.
Object.assign(global, { TextDecoder, TextEncoder });
