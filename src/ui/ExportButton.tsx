export function ExportButton(): string {
  return `
    <div class="export-actions">
      <button type="button" data-action="export-approved-expenses">Export approved expenses</button>
      <button type="button" data-action="export-sales-expenses">Export Sales CSV</button>
    </div>`;
}
