export default {
    name: "htmlImport",
    transform(code: string, id: string) {
        if (/^.*\.html$/g.test(id)) {
            code = `export default \`${code}\``
        }
        return { code }
    }
}