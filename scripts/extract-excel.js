#!/usr/bin/env node

import XLSX from 'xlsx';

// Placeholder images for categories
const IMAGES = {
	checkup: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop',
	vaccine: 'https://images.unsplash.com/photo-1615631648086-325025c9e51e?w=400&h=300&fit=crop',
	branch: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&h=400&fit=crop'
};

// Region mapping based on hospital names
const REGION_MAP = {
	'โรงพยาบาลพริ้นซ์ สุวรรณภูมิ': 'ปริมณฑล',
	'โรงพยาบาลพริ้นซ์ อุทัยธานี': 'ภาคกลาง',
	'โรงพยาบาลพิษณุเวช อุตรดิตถ์': 'ภาคเหนือ',
	'โรงพยาบาลพริ้นซ์ ปากน้ำโพ': 'ภาคกลาง',
	'โรงพยาบาลพิษณุเวช พิจิตร': 'ภาคกลาง',
	'โรงพยาบาลวิรัชศิลป์': 'ภาคใต้',
	'โรงพยาบาลพริ้นซ์ ลำพูน': 'ภาคเหนือ',
	'โรงพยาบาลพริ้นซ์ อุบลราชธานี': 'ภาคอีสาน',
	'โรงพยาบาลพิษณุเวช': 'ภาคเหนือ',
	'โรงพยาบาลพริ้นซ์ สกลนคร': 'ภาคอีสาน',
	'โรงพยาบาลพริ้นซ์ ศรีสะเกษ': 'ภาคอีสาน',
	'โรงพยาบาลพริ้นซ์ มุกดาหาร': 'ภาคอีสาน',
	'โรงพยาบาลธนกาญจน์': 'ภาคตะวันตก'
};

/**
 * Parse description text into items array
 * @param {string} description - Raw description text
 * @returns {string[]} Array of items
 */
function parseItems(description) {
	if (!description) return [];

	const lines = description.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
	const items = [];

	for (const line of lines) {
		// Match lines starting with numbers like "1.", "2.", etc.
		const match = line.match(/^\d+\.\s*(.+)$/);
		if (match) {
			items.push(match[1].trim());
		}
	}

	// If no numbered items found, return the first line as description
	if (items.length === 0 && lines.length > 0) {
		items.push(lines[0]);
	}

	return items;
}

/**
 * Parse conditions text into conditions array
 * @param {string} conditions - Raw conditions text
 * @returns {string[]} Array of conditions
 */
function parseConditions(conditions) {
	if (!conditions) return [];

	const lines = conditions.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
	const result = [];

	for (const line of lines) {
		// Match lines starting with "-"
		const match = line.match(/^-\s*(.+)$/);
		if (match) {
			result.push(match[1].trim());
		}
	}

	return result;
}

/**
 * Get category info from categoryEN
 * @param {string} categoryEN - Category in English
 * @param {string} categoryTH - Category in Thai
 * @returns {object} Category info
 */
function getCategoryInfo(categoryEN, categoryTH) {
	const isVaccine = categoryEN?.toLowerCase().includes('vaccine');
	return {
		category: isVaccine ? 'vaccine' : 'checkup',
		categoryName: categoryTH || (isVaccine ? 'วัคซีน' : 'แพ็กเกจตรวจสุขภาพ')
	};
}

/**
 * Calculate discount percentage
 * @param {number} price - Sale price
 * @param {number} originalPrice - Original price
 * @returns {number} Discount percentage
 */
function calculateDiscount(price, originalPrice) {
	if (!originalPrice || originalPrice <= 0) return 0;
	return Math.round((1 - price / originalPrice) * 100);
}

// Column indices from Excel (0-based)
const COL = {
	NO: 0,
	CATEGORY_EN: 1,
	CATEGORY_TH: 2,
	NAME_EN: 3,
	NAME_TH: 4,
	DESC_EN: 5,
	DESC_TH: 6,
	ORIGINAL_PRICE: 7,
	HOSPITAL: 8,
	CONDITIONS_EN: 9,
	CONDITIONS_TH: 10,
	PRICE: 11
};

/**
 * Main extraction function
 * @param {string} excelPath - Path to Excel file
 */
function extractExcel(excelPath) {
	const workbook = XLSX.readFile(excelPath);
	const branches = [];

	workbook.SheetNames.forEach((sheetName, branchIndex) => {
		const branchId = branchIndex + 1;
		const worksheet = workbook.Sheets[sheetName];
		// Use header: 1 to get array of arrays, skip first row (header)
		const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
		const data = rawData.slice(1); // Skip header row

		// Skip empty sheets
		if (data.length === 0) return;

		const packages = data
			.filter(row => row[COL.NO]) // Skip rows without No.
			.map((row, pkgIndex) => {
				const categoryEN = row[COL.CATEGORY_EN] || '';
				const categoryTH = row[COL.CATEGORY_TH] || '';
				const { category, categoryName } = getCategoryInfo(categoryEN, categoryTH);
				const price = Number(row[COL.PRICE]) || 0;
				const originalPrice = Number(row[COL.ORIGINAL_PRICE]) || price;
				const description = row[COL.DESC_TH] || '';
				const conditions = row[COL.CONDITIONS_TH] || '';

				return {
					id: branchId * 100 + pkgIndex + 1,
					name: row[COL.NAME_TH] || row[COL.NAME_EN] || '',
					category,
					categoryName,
					price,
					originalPrice,
					discount: calculateDiscount(price, originalPrice),
					image: IMAGES[category],
					description,
					items: parseItems(description),
					conditions: parseConditions(conditions)
				};
			});

		branches.push({
			id: branchId,
			name: sheetName,
			address: 'กรุณาติดต่อโรงพยาบาลเพื่อสอบถามที่อยู่',
			phone: '02-000-0000',
			image: IMAGES.branch,
			region: REGION_MAP[sheetName] || 'ไม่ระบุ',
			lat: 0,
			lng: 0,
			googleMapsUrl: '',
			openHours: 'เปิดให้บริการ 24 ชั่วโมง',
			packages
		});
	});

	return { branches };
}

// CLI
const args = process.argv.slice(2);
if (args.length === 0) {
	console.error('Usage: node extract-excel.js <path-to-excel-file>');
	process.exit(1);
}

const excelPath = args[0];
try {
	const result = extractExcel(excelPath);
	console.log(JSON.stringify(result, null, 2));
} catch (error) {
	console.error('Error:', error.message);
	process.exit(1);
}
