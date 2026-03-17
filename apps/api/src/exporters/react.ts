import { PageNode } from '@cratweb/schema';

export class ReactExporter {
  private generateStyles(styles: any): string {
    if (!styles) return '';
    const styleObj: Record<string, string> = {};
    
    if (styles.backgroundColor) styleObj.backgroundColor = styles.backgroundColor;
    if (styles.color) styleObj.color = styles.color;
    if (styles.padding) {
      if (styles.padding.top) styleObj.paddingTop = styles.padding.top;
      if (styles.padding.bottom) styleObj.paddingBottom = styles.padding.bottom;
      if (styles.padding.left) styleObj.paddingLeft = styles.padding.left;
      if (styles.padding.right) styleObj.paddingRight = styles.padding.right;
    }
    
    return JSON.stringify(styleObj);
  }

  private renderNode(node: PageNode): string {
    const children = node.children?.map(child => this.renderNode(child)).join('\n') || '';
    const styles = this.generateStyles(node.styles);
    const props = JSON.stringify(node.props);

    switch (node.type) {
      case 'HeroSection':
        return `
<section style={${styles}} className="hero">
  <h1>{${JSON.stringify(node.props.title)}}</h1>
  <p>{${JSON.stringify(node.props.subtitle)}}</p>
  <a href={${JSON.stringify(node.props.ctaLink)}} className="cta-button">
    {${JSON.stringify(node.props.ctaText)}}
  </a>
  ${children}
</section>`;

      case 'Button':
        return `<button style={${styles}} className="btn btn-${node.props.variant || 'primary'}">${node.props.label}</button>`;

      case 'Text':
        return `<p style={${styles}}>${node.props.content}</p>`;

      case 'Image':
        return `<img src="${node.props.src}" alt="${node.props.alt}" style={${styles}} />`;

      case 'Navbar':
        return `
<nav style={${styles}} className="navbar">
  <div className="logo">{${JSON.stringify(node.props.logo || 'CratWeb')}}</div>
  <ul className="nav-links">
    ${(node.props.links || []).map((link: any) => `<li><a href="${link.href}">${link.label}</a></li>`).join('\n    ')}
  </ul>
</nav>`;

      case 'Footer':
        return `
<footer style={${styles}} className="footer">
  <p>{${JSON.stringify(node.props.copyright || '© 2026 CratWeb')}}</p>
  ${children}
</footer>`;

      case 'Section':
        return `<section style={${styles}}>${children}</section>`;

      case 'Container':
        return `<div style={${styles}} className="container">${children}</div>`;

      default:
        return `<div data-type="${node.type}" style={${styles}}>${children}</div>`;
    }
  }

  export(root: PageNode): string {
    const body = this.renderNode(root);
    return `
import React from 'react';

export default function ExportedPage() {
  return (
    <div className="cratweb-page">
      ${body}
    </div>
  );
}
    `.trim();
  }
}
