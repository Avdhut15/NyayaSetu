// FAQ Matching Algorithm
// Intelligently matches user queries to FAQ answers using keyword matching and relevance scoring

import { faqData, fallbackResponses } from './faqData';

/**
 * Normalize text for better matching
 * @param {string} text - Text to normalize
 * @returns {string} Normalized text
 */
const normalizeText = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s]/g, '') // Remove punctuation
        .replace(/\s+/g, ' '); // Normalize spaces
};

/**
 * Tokenize text into words
 * @param {string} text - Text to tokenize
 * @returns {Array<string>} Array of words
 */
const tokenize = (text) => {
    return normalizeText(text).split(' ').filter(word => word.length > 0);
};

/**
 * Calculate relevance score between query and FAQ
 * @param {string} query - User's query
 * @param {Object} faq - FAQ object
 * @returns {number} Relevance score (0-100)
 */
const calculateRelevance = (query, faq) => {
    const queryTokens = tokenize(query);
    const questionTokens = tokenize(faq.question);
    const keywords = faq.keywords.map(k => normalizeText(k));

    let score = 0;
    const maxScore = 100;

    // 1. Direct keyword matching (40 points)
    const keywordMatches = queryTokens.filter(token =>
        keywords.some(keyword => keyword.includes(token) || token.includes(keyword))
    ).length;
    score += Math.min(40, (keywordMatches / queryTokens.length) * 40);

    // 2. Question similarity (30 points)
    const questionMatches = queryTokens.filter(token =>
        questionTokens.some(qToken => qToken.includes(token) || token.includes(qToken))
    ).length;
    score += Math.min(30, (questionMatches / queryTokens.length) * 30);

    // 3. Exact phrase matching (30 points bonus)
    const normalizedQuery = normalizeText(query);
    const normalizedQuestion = normalizeText(faq.question);

    if (normalizedQuery === normalizedQuestion) {
        score += 30;
    } else if (normalizedQuestion.includes(normalizedQuery) || normalizedQuery.includes(normalizedQuestion)) {
        score += 15;
    }

    // 4. Common question patterns bonus
    const commonPatterns = [
        { pattern: /what is|whats|what's/, boost: 5 },
        { pattern: /how to|how do|how can/, boost: 5 },
        { pattern: /can i|is it possible/, boost: 5 },
        { pattern: /why|where|when|who/, boost: 3 }
    ];

    commonPatterns.forEach(({ pattern, boost }) => {
        if (pattern.test(normalizedQuery)) {
            score += boost;
        }
    });

    return Math.min(maxScore, Math.round(score));
};

/**
 * Find the best matching FAQ for a user query
 * @param {string} query - User's question
 * @returns {Object} Match result with FAQ and confidence
 */
export const findBestMatch = (query) => {
    if (!query || query.trim().length === 0) {
        return {
            matched: false,
            message: "Please ask a question and I'll try to help!",
            suggestions: []
        };
    }

    // Calculate scores for all FAQs
    const scoredFaqs = faqData.map(faq => ({
        faq,
        score: calculateRelevance(query, faq)
    }));

    // Sort by score (highest first)
    scoredFaqs.sort((a, b) => b.score - a.score);

    const bestMatch = scoredFaqs[0];
    const CONFIDENCE_THRESHOLD = 35; // Minimum score to return an answer

    if (bestMatch.score >= CONFIDENCE_THRESHOLD) {
        // Find related FAQs (same category or similar score)
        const relatedFaqs = scoredFaqs
            .filter(item =>
                (item.faq.category === bestMatch.faq.category && item.faq.id !== bestMatch.faq.id) ||
                (item.score >= CONFIDENCE_THRESHOLD * 0.7 && item.faq.id !== bestMatch.faq.id)
            )
            .slice(0, 3)
            .map(item => item.faq);

        return {
            matched: true,
            faq: bestMatch.faq,
            confidence: bestMatch.score,
            relatedFaqs,
            message: bestMatch.faq.answer
        };
    }

    // No good match found - return fallback
    const randomFallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

    // Suggest top 3 closest matches as alternatives
    const suggestions = scoredFaqs.slice(0, 3).map(item => item.faq);

    return {
        matched: false,
        message: randomFallback,
        suggestions,
        confidence: bestMatch.score
    };
};

/**
 * Get FAQ by ID
 * @param {number} faqId - FAQ ID
 * @returns {Object|null} FAQ object or null
 */
export const getFaqById = (faqId) => {
    return faqData.find(faq => faq.id === faqId) || null;
};

/**
 * Get all FAQs by category
 * @param {string} category - Category name
 * @returns {Array<Object>} Array of FAQ objects
 */
export const getFaqsByCategory = (category) => {
    return faqData.filter(faq => faq.category === category);
};

export default { findBestMatch, getFaqById, getFaqsByCategory };
