import initialize, * as native from "./native/culprit_wasm.js";
/** Initialize the local module once before calling its synchronous pure operations. */
export async function init(input) {
    await initialize(input);
}
/** The exact Core error returned by the shared parser/export owner, without a second message catalogue. */
export class ParserError extends Error {
    error;
    constructor(error) {
        super(error.message);
        this.name = "ParserError";
        this.error = error;
    }
}
function result(encoded) {
    const decoded = JSON.parse(encoded);
    if ("Err" in decoded)
        throw new ParserError(decoded.Err);
    return decoded.Ok;
}
/** Split using this engine's native defaults. The open hint never authorizes execution. */
export function prepareEditorSql(engine, text, showWrites = false) {
    return result(native.prepareEditorSqlJson(engine, text, showWrites));
}
/** Prepare workload text for editing without opening a connection or executing SQL. */
export function prepareCapturedQuery(engine, text, parameters, compiled) {
    return result(native.prepareCapturedQueryJson(engine, text, parameters ?? undefined, compiled ?? undefined));
}
/** Render a bounded preview and its effective row limit. Filters require a native workspace. */
export function editorPreview(engine, options) {
    return result(native.editorPreviewJson(engine, JSON.stringify(options)));
}
/** Parse only supplied text. An engine hint is checked by the existing strict native-format owner. */
export function parsePlan(input, engine) {
    return result(native.parsePlanJson(input, JSON.stringify(engine ?? null)));
}
/** Compare two plans using only the facts recorded in those plans. */
export function diffPlans(a, nameA, b, nameB) {
    return result(native.diffPlansJson(JSON.stringify(a), nameA, JSON.stringify(b), nameB));
}
/** Parse native deadlock text into the existing Core observations; no source or clock is inferred. */
export function parseDeadlock(input) {
    return result(native.parseDeadlockJson(input));
}
/** Decode a binary SQL Server Extended Events (.xel) buffer within explicit or default bounds. XML text is refused on this route. */
export function parseXel(input, limits) {
    return result(native.parseXelJson(input, JSON.stringify(limits ?? null)));
}
/** Decode exported SQL Server Extended Events XML (`<events>`, `<RingBufferTarget>`, or `<event>`) within bounds. Binary .xel is refused. */
export function parseExtendedEventsXml(input, limits) {
    const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
    return result(native.parseExtendedEventsXmlJson(bytes, JSON.stringify(limits ?? null)));
}
/** Keep the existing Markdown/HTML/native redaction and file-naming policy. */
export function exportPlan(plan, title, format, options) {
    const exportedAt = `${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`;
    return result(native.exportPlanJson(JSON.stringify(plan), title, JSON.stringify(format), JSON.stringify(options), exportedAt));
}
