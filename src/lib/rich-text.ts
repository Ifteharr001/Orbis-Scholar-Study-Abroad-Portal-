const allowedTags = new Set(["P", "DIV", "BR", "STRONG", "B", "EM", "I", "U", "UL", "OL", "LI"]);
const blockedTags = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "SVG", "MATH"]);

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sanitizeRichText(html: string) {
  const parsed = new DOMParser().parseFromString(html, "text/html");

  const cleanNode = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      return escapeHtml(node.textContent || "");
    }

    if (!(node instanceof Element)) {
      return "";
    }

    if (blockedTags.has(node.tagName)) {
      return "";
    }

    const children = Array.from(node.childNodes, cleanNode).join("");
    if (!allowedTags.has(node.tagName)) {
      return children;
    }

    if (node.tagName === "BR") {
      return "<br>";
    }

    const tagName = node.tagName === "DIV" ? "p" : node.tagName.toLowerCase();
    return `<${tagName}>${children}</${tagName}>`;
  };

  return Array.from(parsed.body.childNodes, cleanNode).join("");
}
