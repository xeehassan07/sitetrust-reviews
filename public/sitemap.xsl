<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="sitemap xhtml">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Sitemap · Site Trust</title>
        <style>
          :root { --accent: #dc2626; --ink: #111827; --muted: #6b7280; --border: #e5e7eb; --bg: #f9fafb; }
          * { box-sizing: border-box; }
          body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink); background: var(--bg); }
          header { padding: 26px 24px 18px; background: #ffffff; border-bottom: 1px solid var(--border); }
          h1 { margin: 0 0 4px; font-size: 22px; letter-spacing: -0.02em; }
          .sub { margin: 0; color: var(--muted); font-size: 14px; }
          .sub strong { color: var(--accent); font-weight: 700; }
          main { max-width: 1100px; margin: 0 auto; padding: 24px 16px 48px; }
          table { width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
          thead th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); padding: 12px 14px; background: #ffffff; border-bottom: 2px solid var(--border); }
          tbody td { padding: 10px 14px; border-bottom: 1px solid var(--border); font-size: 13px; vertical-align: top; }
          tbody tr:last-child td { border-bottom: none; }
          tbody tr:hover { background: #fef2f2; }
          td.url a { color: var(--ink); text-decoration: none; word-break: break-all; }
          td.url a:hover { color: var(--accent); text-decoration: underline; }
          td.date { white-space: nowrap; color: var(--muted); }
          .langs { display: flex; flex-wrap: wrap; gap: 6px; }
          .lang { display: inline-block; padding: 2px 9px; font-size: 11px; border: 1px solid var(--border); border-radius: 999px; color: var(--muted); text-decoration: none; }
          .lang:hover { border-color: var(--accent); color: var(--accent); }
        </style>
      </head>
      <body>
        <header>
          <h1>Sitemap</h1>
          <p class="sub"><strong><xsl:value-of select="count(//sitemap:url)"/></strong> URLs across 5 languages</p>
        </header>
        <main>
          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Last modified</th>
                <th>Language versions</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="//sitemap:url">
                <tr>
                  <td class="url"><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td class="date"><xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/></td>
                  <td class="langs">
                    <xsl:for-each select="xhtml:link">
                      <a class="lang" href="{@href}"><xsl:value-of select="@hreflang"/></a>
                    </xsl:for-each>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
