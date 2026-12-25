export function markdownFile(pathname: string, routes: object): string;
export function wantsMarkdown(req: { accepts(types: string[]): string | false }, res: { vary(field: string): unknown }): boolean;
