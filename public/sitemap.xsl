<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="s">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta name="robots" content="noindex"/>
        <title>Site Map | Site Trust</title>
        <style>
          :root { color-scheme: light dark; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background: #f8fafc;
            color: #0f172a;
            line-height: 1.5;
          }
          .wrap { max-width: 960px; margin: 0 auto; padding: 40px 20px 80px; }
          header { margin-bottom: 28px; }
          .brand { font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #dc2626; }
          h1 { margin: 6px 0 6px; font-size: 30px; font-weight: 800; letter-spacing: -.02em; }
          .sub { margin: 0; color: #64748b; font-size: 15px; }
          .count { margin-top: 12px; font-size: 13px; color: #94a3b8; }
          table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
          thead th {
            text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .05em;
            color: #64748b; background: #f1f5f9; padding: 12px 16px; border-bottom: 1px solid #e2e8f0;
          }
          tbody td { padding: 11px 16px; border-bottom: 1px solid #f1f5f9; font-size: 14px; vertical-align: top; }
          tbody tr:last-child td { border-bottom: none; }
          tbody tr:hover { background: #f8fafc; }
          .idx { color: #94a3b8; width: 40px; }
          a { color: #1d4ed8; text-decoration: none; }
          a:hover { text-decoration: underline; }
          .url { word-break: break-all; }
          .meta { color: #64748b; font-size: 13px; white-space: nowrap; }
          footer { margin-top: 20px; font-size: 13px; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <header>
            <div class="brand">Site Trust</div>
            <h1>Site Map</h1>
            <p class="sub">All pages on site-trust.com, across every language.</p>
            <p class="count">Total URLs: <xsl:value-of select="count(s:urlset/s:url)"/></p>
          </header>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>URL</th>
                <th>Last modified</th>
                <th>Change freq.</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="s:urlset/s:url">
                <tr>
                  <td class="idx"><xsl:value-of select="position()"/></td>
                  <td class="url"><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td class="meta"><xsl:value-of select="s:lastmod"/></td>
                  <td class="meta"><xsl:value-of select="s:changefreq"/></td>
                  <td class="meta"><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>

          <footer>This file is an XML sitemap for search engines. A stylesheet renders this readable list for humans.</footer>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
