import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CadetProfile, AlumniProfile } from '../types';

export function exportCadetsToExcel(cadets: CadetProfile[], fileName: string = 'BNCC_Platoon_Nominal_Roll.xlsx') {
  const dataRows = cadets.map((c, index) => ({
    'SL No': index + 1,
    'Cadet Number': c.cadetNumber,
    'Full Name': c.fullName,
    'Bangla Name': c.fullNameBn,
    'Rank': c.rank,
    'Wing': c.wing,
    'Regiment': c.regiment,
    'Battalion': c.battalion,
    'Platoon': c.platoon,
    'Institution': c.institution,
    'Department': c.department || 'N/A',
    'Blood Group': c.bloodGroup,
    'Joining Year': c.joiningYear,
    'Phone': c.phone,
    'Emergency Contact': c.emergencyPhone,
    'Email': c.email,
    'Gender': c.gender,
    'Validation Status': c.validationStatus,
  }));

  const worksheet = XLSX.utils.json_to_sheet(dataRows);
  // Auto column width calculation
  const columnWidths = [
    { wch: 6 },
    { wch: 18 },
    { wch: 28 },
    { wch: 28 },
    { wch: 22 },
    { wch: 10 },
    { wch: 20 },
    { wch: 15 },
    { wch: 18 },
    { wch: 25 },
    { wch: 22 },
    { wch: 12 },
    { wch: 12 },
    { wch: 16 },
    { wch: 16 },
    { wch: 25 },
    { wch: 10 },
    { wch: 16 },
  ];
  worksheet['!cols'] = columnWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Nominal Roll');
  XLSX.writeFile(workbook, fileName);
}

export function exportCadetsToPDF(cadets: CadetProfile[], reportTitle: string = 'BNCC PLATOON NOMINAL ROLL') {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  // Header banner
  doc.setFillColor(15, 23, 42); // Dark slate bg
  doc.rect(0, 0, 297, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('BANGLADESH NATIONAL CADET CORPS (BNCC)', 148, 10, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`${reportTitle} - HQ BATTALION REPORT`, 148, 17, { align: 'center' });

  // Report Date & Total Count
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  const nowStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  doc.text(`Generated Date: ${nowStr}`, 14, 30);
  doc.text(`Total Cadets Count: ${cadets.length}`, 283, 30, { align: 'right' });

  // Table Columns
  const tableHead = [['SL', 'Cadet No', 'Rank', 'Full Name', 'Wing', 'Institution / Dept', 'Blood', 'Joining', 'Phone', 'Status']];
  
  const tableRows = cadets.map((c, idx) => [
    idx + 1,
    c.cadetNumber,
    c.rank,
    c.fullName,
    c.wing,
    `${c.institution} (${c.department || 'N/A'})`,
    c.bloodGroup,
    c.joiningYear,
    c.phone,
    c.validationStatus
  ]);

  autoTable(doc, {
    startY: 34,
    head: tableHead,
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [22, 101, 52], // BNCC Green color
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59]
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    },
    margin: { top: 34, left: 14, right: 14 }
  });

  // Footer signature line
  const finalY = (doc as any).lastAutoTable?.finalY || 160;
  if (finalY < 170) {
    doc.setFontSize(9);
    doc.text('-------------------------------------------', 220, finalY + 25);
    doc.text('Platoon Commander Signature & Stamp', 215, finalY + 30);
  }

  doc.save(`${reportTitle.replace(/\s+/g, '_')}_${nowStr.replace(/\s+/g, '_')}.pdf`);
}

export function exportAlumniToExcel(alumni: AlumniProfile[]) {
  const rows = alumni.map((a, i) => ({
    'SL': i + 1,
    'Cadet No': a.cadetNumber,
    'Name': a.fullName,
    'Bangla Name': a.fullNameBn,
    'Rank Achieved': a.rankAchieved,
    'Passing Year': a.passingYear,
    'Current Profession': a.currentProfession,
    'Organization': a.currentOrganization,
    'Phone': a.phone || 'N/A',
    'Email': a.email || 'N/A',
    'Blood Group': a.bloodGroup || 'N/A'
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Alumni Directory');
  XLSX.writeFile(wb, 'BNCC_Alumni_Directory.xlsx');
}
