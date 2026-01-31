const { test, expect } = require('@playwright/test');

// Helper function to wait for real-time translation to complete
async function waitForTranslation(page, timeout = 2000) {
  await page.waitForTimeout(timeout);
}

// Helper function to convert and read output
async function convertAndRead(page, input) {
  const textarea = page.locator('textarea[placeholder*="Singlish"]');
  await textarea.fill(input);
  await waitForTranslation(page);
  
  // First try to get from the output textarea directly (most reliable)
  let output = '';
  try {
    const textareas = await page.locator('textarea').all();
    if (textareas.length >= 2) {
      output = await textareas[1].inputValue();
    }
  } catch (e) {}
  
  // If textarea approach didn't work, try finding the output div
  // but avoid suggestion dropdowns
  if (!output || output.length === 0) {
    try {
      // Wait a bit more for suggestions to disappear
      await page.waitForTimeout(500);
      
      // Look for the main content area, avoiding popups/suggestions
      const outputDiv = page.locator('div').filter({ hasText: /[අ-ෆ]/ }).last();
      const text = await outputDiv.textContent();
      
      // Extract only continuous Sinhala text (the actual translation)
      // This regex captures the main translated text
      const lines = text.split('\n').filter(line => /[අ-ෆ]/.test(line));
      output = lines[lines.length - 1] || text;
    } catch (e) {}
  }
  
  return (output || '').trim();
}

// Helper function to check for Sinhala characters
function hasSinhalaChars(text) {
  return /[\u0D80-\u0DF8]/.test(text);
}

// Auto-generated from uploaded Excel
const testData = [






  {
    id: "Pos_Fun_0001",
    name: "Informal phrasing",
    type: "positive",
    lengthType: "M",
    input: "machan me ubata project group ekak thiyanavaadha ? apita eka lamayek aduyi. oya balala kiyanako.",
    expected: "මචං මේ උඹට ප්‍රොජෙක්ට් ගෘප් එකක් තියෙනවද? අපිට එක ළමයෙක් අඩුයි. ඔයා බලලා කියන්නකෝ."
  },
  {
    id: "Pos_Fun_0002",
    name: "Route asking sentence",
    type: "positive",
    lengthType: "M",
    input: "karuNaakaralaa mata rathnapurata yana paara kiyanna puluvandha ?",
    expected: "කරුණාකරලා මට රත්නපුරට යන පාර කියන්න පුළුවන්ද?"
  },
  {
    id: "Pos_Fun_0003",
    name: "Emotional statement",
    type: "positive",
    lengthType: "S",
    input: "mata epaa velaa inne.",
    expected: "මට එපා වෙලා ඉන්නේ."
  },
  {
    id: "Pos_Fun_0004",
    name: "Conditional sentence",
    type: "positive",
    lengthType: "S",
    input: "oya enavaanam mama balan innavaa.",
    expected: "ඔයා එනවානම් මම බලාගෙන ඉන්නවා."
  },
  {
    id: "Pos_Fun_0005",
    name: "Question sentence",
    type: "positive",
    lengthType: "S",
    input: "mata mathak naee mokakdha ?",
    expected: "මට මතක නැහැ මොකක්ද?"
  },
  {
    id: "Pos_Fun_0006",
    name: "Instruction sentence",
    type: "positive",
    lengthType: "M",
    input: "oyaa adhala documents tika print karala, folder ekata danna.",
    expected: "ඔයා අදාල ඩොකියුමන්ට් ටික ප්‍රින්ට් කරලා ෆෝල්ඩර් එකට දන්න."
  },
  {
    id: "Pos_Fun_0007",
    name: "Meeting notification",
    type: "positive",
    lengthType: "L",
    input: "api Zoom meeting ekak thiyenavaa, Monday 10am ekata lamayava join karanna.",
    expected: "අපිට Zoom මීටින් එකක් තියෙනවා, සඳුදා පෙ.ව. 10ට join කරන්න."
  },
  {
    id: "Pos_Fun_0008",
    name: "Request sentence",
    type: "positive",
    lengthType: "M",
    input: "oyata puluvandha havasata enakota kaden haal 10kg aran enna",
    expected: "ඔයාට පුළුවන්ද හවසට එනකොට කඩෙන් හාල් කිලෝ 10ක් අරන් එන්න?"
  },
  {
    id: "Pos_Fun_0009",
    name: "Approval request",
    type: "positive",
    lengthType: "M",
    input: "karunaakaralaa mage report eka check karanna saha approve karanna.",
    expected: "කරුණාකරලා මගේ රිපෝට් එක චෙක් කරලා ඇප්‍රූව් කරන්න."
  },
  {
    id: "Pos_Fun_0010",
    name: "Future plan statement",
    type: "positive",
    lengthType: "S",
    input: "mama heta oyalage gedara enavaa",
    expected: "මම හෙට ඔයාලගේ ගෙදර එනවා."
  }
];

test.describe('Singlish to Sinhala Translator Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the translator website
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  // Generate test cases from test data
  testData.forEach((testCase) => {
    test(`${testCase.id} - ${testCase.name}`, async ({ page }) => {
      const rawOutput = await convertAndRead(page, testCase.input);
      
      // Clean up the output - remove any UI text, keep only the translation
      // Remove common UI elements that might be captured
      let output = rawOutput
        .replace(/Singlish.*?Translator/gi, '')
        .replace(/Switch Typing Language/gi, '')
        .replace(/Features/gi, '')
        .replace(/View Suggestions/gi, '')
        .replace(/Word Autocorrect/gi, '')
        .replace(/Singlish Touchpad/gi, '')
        .replace(/Translate/gi, '')
        .replace(/Clear/gi, '')
        .replace(/English/gi, '')
        .replace(/🔁/g, '')
        .replace(/🗑️/g, '')
        .trim();
      
      // Extract only the Sinhala text with allowed characters
      const sinhalaMatch = output.match(/[අ-ෆ\u0DCA\u0DCF-\u0DDF\u200D\s!?.,;:\-0-9A-Za-z/]+/);
      if (sinhalaMatch) {
        output = sinhalaMatch[0].trim();
      }
      
      // Check that output exists and contains Sinhala characters
      expect(output.length).toBeGreaterThan(0);
      expect(hasSinhalaChars(output)).toBe(true);
      
      // Check exact match with expected output
      expect(output).toBe(testCase.expected);
    });
  });
});

module.exports = testData;
