<?xml version="1.0" encoding="UTF-8"?>
<!--
  XSLT stylesheet that turns /sitemap.xml into a human-readable HTML
  table when opened in a browser. Crawlers (Google, Bing, Screaming
  Frog) ignore the stylesheet and consume the raw XML directly, so
  this is purely a developer/operator nicety with zero SEO cost.

  Tied to the Hubly editorial palette — solid #050409 background,
  acid #D6FF37 accents, monospaced metadata.
-->
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" indent="yes" encoding="UTF-8" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>Sitemap · Hubly</title>
        <meta name="robots" content="noindex" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>
          :root {
            --ink-0: #050409;
            --ink-1: #0b0817;
            --paper: #ece8f7;
            --acid:  #d6ff37;
            --hair:  rgba(255,255,255,0.08);
          }
          *, *::before, *::after { box-sizing: border-box; }
          html, body {
            margin: 0; padding: 0;
            background: var(--ink-0);
            color: var(--paper);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                         Roboto, Helvetica, Arial, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          .wrap { max-width: 1100px; margin: 0 auto; padding: 48px 24px 96px; }
          .eyebrow {
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.22em;
            color: rgba(236,232,247,0.55);
          }
          .acid { color: var(--acid); }
          h1 {
            margin: 14px 0 6px;
            font-size: 40px;
            font-weight: 600;
            letter-spacing: -0.01em;
          }
          .lead {
            color: rgba(236,232,247,0.65);
            max-width: 56ch;
            margin: 0 0 32px;
          }
          .stats {
            display: flex;
            gap: 32px;
            border-top: 1px solid var(--hair);
            border-bottom: 1px solid var(--hair);
            padding: 14px 0;
            margin-bottom: 24px;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 12px;
            color: rgba(236,232,247,0.55);
          }
          .stats b { color: var(--paper); font-weight: 600; }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          }
          th {
            text-align: left;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 10px;
            font-weight: 500;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: rgba(236,232,247,0.5);
            border-bottom: 1px solid var(--hair);
            padding: 12px 12px 12px 0;
          }
          td {
            padding: 14px 12px 14px 0;
            border-bottom: 1px solid var(--hair);
            vertical-align: top;
          }
          tr:hover td { background: rgba(255,255,255,0.02); }
          a {
            color: var(--paper);
            text-decoration: none;
            border-bottom: 1px solid rgba(214,255,55,0.3);
          }
          a:hover { border-bottom-color: var(--acid); }
          .meta {
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 12px;
            color: rgba(236,232,247,0.55);
            white-space: nowrap;
          }
          .alts {
            margin-top: 8px;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 10px;
          }
          .alts-label {
            display: block;
            margin-bottom: 4px;
            color: rgba(236,232,247,0.4);
            text-transform: uppercase;
            letter-spacing: 0.18em;
          }
          .alts-row {
            display: flex; flex-wrap: wrap; gap: 4px 6px;
          }
          .alts-row a {
            border: 1px solid var(--hair);
            border-radius: 999px;
            padding: 2px 8px;
            color: rgba(236,232,247,0.65);
          }
          .alts-row a:hover {
            border-color: rgba(214,255,55,0.45);
            color: var(--paper);
          }
          .legend {
            margin-top: 28px;
            padding: 14px 18px;
            border: 1px solid var(--hair);
            border-radius: 14px;
            background: rgba(255,255,255,0.02);
            font-size: 12px;
            line-height: 1.55;
            color: rgba(236,232,247,0.65);
          }
          .legend strong { color: var(--paper); }
          .legend code {
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 11px;
            color: var(--acid);
            background: rgba(214,255,55,0.06);
            padding: 1px 6px;
            border-radius: 4px;
          }
          .footnote {
            margin-top: 32px;
            font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
            font-size: 11px;
            color: rgba(236,232,247,0.4);
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <p class="eyebrow">
            <span class="acid">◦</span> Sitemap · Hubly
          </p>
          <h1>Site index</h1>
          <p class="lead">
            Machine-readable list of every public route on this site,
            with alternate language URLs declared via hreflang. Search
            engines consume this XML directly; the formatting you see
            is an XSL stylesheet rendered client-side.
          </p>

          <div class="stats">
            <span><b><xsl:value-of select="count(s:urlset/s:url)" /></b> URLs</span>
            <span><b><xsl:value-of select="count(s:urlset/s:url[1]/xhtml:link)" /></b> hreflang variants per URL</span>
          </div>

          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Last modified</th>
                <th>Change freq</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td>
                    <a>
                      <xsl:attribute name="href"><xsl:value-of select="s:loc" /></xsl:attribute>
                      <xsl:value-of select="s:loc" />
                    </a>
                    <div class="alts">
                      <span class="alts-label">Language equivalents of this page · hreflang</span>
                      <div class="alts-row">
                        <xsl:for-each select="xhtml:link">
                          <a>
                            <xsl:attribute name="href"><xsl:value-of select="@href" /></xsl:attribute>
                            <xsl:attribute name="title">Equivalent URL in <xsl:value-of select="@hreflang" /> — <xsl:value-of select="@href" /></xsl:attribute>
                            <xsl:value-of select="@hreflang" />
                          </a>
                        </xsl:for-each>
                      </div>
                    </div>
                  </td>
                  <td class="meta"><xsl:value-of select="substring(s:lastmod,1,10)" /></td>
                  <td class="meta"><xsl:value-of select="s:changefreq" /></td>
                  <td class="meta"><xsl:value-of select="s:priority" /></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <div class="legend">
            <p style="margin:0 0 8px;">
              <strong>About the language pills below each URL.</strong>
              They are <code>&lt;xhtml:link rel="alternate" hreflang="…"&gt;</code>
              annotations — Google's official way of declaring
              equivalent pages across languages. Each pill links to the
              <em>same page in another language</em> (e.g. clicking
              <code>es</code> on <code>/pricing</code> takes you to
              <code>/es/pricing</code>), <em>not</em> to a per-language
              sitemap.
            </p>
            <p style="margin:0;">
              For sites at this scale a single sitemap with embedded
              hreflang per URL is the recommended pattern. Per-language
              sitemap files (referenced from a sitemap index) are only
              needed when one language alone has tens of thousands of
              URLs.
            </p>
          </div>

          <p class="footnote">
            This page is rendered from <code>/sitemap.xml</code> via
            <code>/sitemap.xsl</code>. Hidden from search indexes —
            crawlers consume the raw XML.
          </p>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
