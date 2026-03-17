import { PageNode } from '@cratweb/schema';

export class HTMLExporter {
  export(root: PageNode): string {
    return `<!DOCTYPE html><html><body><h1>HTML Export not fully implemented yet</h1></body></html>`;
  }
}
