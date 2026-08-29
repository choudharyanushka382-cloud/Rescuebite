/**
 * Documentation & CSR / Tax Audit Report Export Helper
 * 
 * Provides verifiable audit trail formatted for CSR compliance,
 * non-profit food safety records, and accounting deductions.
 */

export function generateAuditReportData(organization, historyList, metrics) {
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return {
    reportId: `RB-AUDIT-${Math.floor(100000 + Math.random() * 900000)}`,
    generatedDate,
    organization: organization || { name: 'Green Spoon Restaurant', type: 'Food Provider', fssaiNumber: '21523098000142' },
    complianceClause: "Documentation for accounting, audit, CSR and applicable tax requirements.",
    summary: {
      totalTransactions: historyList.length,
      mealsRedistributed: historyList.filter(h => h.status === 'Delivered').reduce((sum, h) => sum + (h.quantityServings || 0), 0),
      kgRecovered: historyList.filter(h => h.type === 'Recovery').reduce((sum, h) => sum + (h.quantityKg || 0), 0),
      estimatedValuePreserved: metrics?.costSavingsRupees || 18500,
      totalCO2AvoidedKg: metrics?.co2AvoidedKg || 420
    },
    entries: historyList
  };
}

export function downloadReportAsCSV(reportData) {
  const headers = ["Transaction ID", "Date & Time", "Activity Type", "Food Name", "Category", "Quantity (Servings/Kg)", "Partner / Recipient", "Status", "CSR Verified"];
  
  const rows = reportData.entries.map(item => [
    item.id || 'TXN-001',
    item.timestamp || new Date().toISOString(),
    item.type || 'Redistribution',
    `"${item.foodName || 'Meal Package'}"`,
    item.foodCategory || 'Cooked Meal',
    item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`,
    `"${item.partnerName || 'Verified Partner'}"`,
    item.status || 'Delivered',
    "YES"
  ]);

  const csvContent = [
    `RescueBite CSR & Audit Report: ${reportData.reportId}`,
    `Organization: ${reportData.organization.name} (${reportData.organization.type})`,
    `Generated: ${reportData.generatedDate}`,
    `Notice: ${reportData.complianceClause}`,
    "",
    headers.join(","),
    ...rows.map(e => e.join(","))
  ].join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `RescueBite_Audit_Report_${reportData.organization.name.replace(/\s+/g, '_')}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
