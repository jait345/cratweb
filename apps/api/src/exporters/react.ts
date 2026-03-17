import { PageNode, Styles } from '@cratweb/schema';

export class ReactExporter {
  private generateStyles(styles: Styles): string {
    if (!styles) return '{}';
    const styleObj: Record<string, string> = {};
    
    // Mapping properties to CSS camelCase
    if (styles.backgroundColor) styleObj.backgroundColor = styles.backgroundColor;
    if (styles.color) styleObj.color = styles.color;
    if (styles.fontSize) styleObj.fontSize = styles.fontSize;
    if (styles.fontWeight) styleObj.fontWeight = styles.fontWeight;
    if (styles.borderRadius) styleObj.borderRadius = styles.borderRadius;

    if (styles.padding) {
      if (styles.padding.top) styleObj.paddingTop = styles.padding.top;
      if (styles.padding.bottom) styleObj.paddingBottom = styles.padding.bottom;
      if (styles.padding.left) styleObj.paddingLeft = styles.padding.left;
      if (styles.padding.right) styleObj.paddingRight = styles.padding.right;
    }

    if (styles.margin) {
      if (styles.margin.top) styleObj.marginTop = styles.margin.top;
      if (styles.margin.bottom) styleObj.marginBottom = styles.margin.bottom;
      if (styles.margin.left) styleObj.marginLeft = styles.margin.left;
      if (styles.margin.right) styleObj.marginRight = styles.margin.right;
    }
    
    // Convert to JS object string for React style prop
    return JSON.stringify(styleObj);
  }

  private renderNode(node: PageNode): string {
    const children = node.children?.map(child => this.renderNode(child)).join('\n') || '';
    const styles = this.generateStyles(node.styles);

    switch (node.type) {
      case 'HeroSection':
        return `
      <section style={${styles}} className="hero">
        <div className="hero-content">
          <h1>{${JSON.stringify(node.props.title || 'Welcome')}}</h1>
          <p>{${JSON.stringify(node.props.subtitle || '')}}</p>
          ${node.props.ctaText ? `
          <a href={${JSON.stringify(node.props.ctaLink || '#')}} className="cta-button">
            {${JSON.stringify(node.props.ctaText)}}
          </a>` : ''}
        </div>
        ${children}
      </section>`;

      case 'Button':
        return `      <button style={${styles}} className="btn btn-${node.props.variant || 'primary'}">${node.props.label || 'Click me'}</button>`;

      case 'Text':
        return `      <p style={${styles}}>${node.props.content || ''}</p>`;

      case 'Image':
        return `      <img src="${node.props.src || ''}" alt="${node.props.alt || ''}" style={${styles}} />`;

      case 'Navbar':
        return `
      <nav style={${styles}} className="navbar">
        <div className="container">
          <div className="logo">{${JSON.stringify(node.props.logo || 'CratWeb')}}</div>
          <ul className="nav-links">
            ${(node.props.links || []).map((link: any) => `<li><a href="${link.href || '#'}">${link.label || 'Link'}</a></li>`).join('\n            ')}
          </ul>
        </div>
      </nav>`;

      case 'Footer':
        return `
      <footer style={${styles}} className="footer">
        <div className="container">
          <p>{${JSON.stringify(node.props.copyright || '© 2026 CratWeb')}}</p>
          ${children}
        </div>
      </footer>`;

      case 'Section':
        return `      <section style={${styles}}>${children}</section>`;

      case 'Container':
        return `      <div style={${styles}} className="container">${children}</div>`;

      default:
        return `      <div data-type="${node.type}" style={${styles}}>${children}</div>`;
    }
  }

  export(root: PageNode): string {
    const body = this.renderNode(root);
    return `
import React from 'react';

/**
 * Exported Page from CratWeb
 * This component is self-contained and uses standard React style props.
 */
export default function ExportedPage() {
  return (
    <div className="cratweb-page">
${body}
    </div>
  );
}

// Basic styles to ensure visibility
const styles = \`
  .cratweb-page { font-family: sans-serif; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
  .navbar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; }
  .nav-links { display: flex; list-style: none; gap: 1rem; }
  .hero { padding: 4rem 0; text-align: center; }
  .cta-button { display: inline-block; padding: 0.75rem 1.5rem; background: #007bff; color: white; text-decoration: none; border-radius: 4px; }
  .footer { padding: 2rem 0; text-align: center; border-top: 1px solid #eee; }
\`;
    `.trim();
  }
}
