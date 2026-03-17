import { PageNode } from '@cratweb/schema';

export class PHPExporter {
  export(root: PageNode): string {
    return `<?php echo "<h1>PHP Export not fully implemented yet</h1>"; ?>`;
  }
}
