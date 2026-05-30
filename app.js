/* AeroGrammar - Main Application Logic & Syllabus Database */

// ==========================================
// 1. GRAMMAR SYLLABUS DATA (LOADED FROM database.js)
// ==========================================
// grammarData is defined globally in database.js


// ==========================================
// 2. STATE MANAGEMENT (LOCAL STORAGE)
// ==========================================
let completedItems = JSON.parse(localStorage.getItem("completedItems")) || [];
let totalQuestionsSolved = parseInt(localStorage.getItem("totalQuestionsSolved")) || 0;
let totalCorrectAnswers = parseInt(localStorage.getItem("totalCorrectAnswers")) || 0;
let dailyStreak = parseInt(localStorage.getItem("dailyStreak")) || 0;
let lastActiveDate = localStorage.getItem("lastActiveDate") || null;

// Temporary active quiz state
let activeQuizQuestions = [];
let currentQuestionIndex = 0;
let quizScore = 0;
let userAnswers = [];
let currentActiveTopic = null; // Tracks active topic object loaded in content-body
let currentExerciseSub = null; // Tracks the exercise subsection for current topic
let activeExerciseBlock = null; // Tracks active Roman numeral exercise block
let focusMode = false;
let flaggedQuestions = new Set();

// ==========================================
// 3. UI ELEMENT SELECTORS
// ==========================================
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const sidebarChaptersList = document.getElementById("sidebarChaptersList");
const lessonView = document.getElementById("lessonView");
const lessonBreadcrumb = document.getElementById("lessonBreadcrumb");
const lessonTitle = document.getElementById("lessonTitle");
const btnToggleSidebar = document.getElementById("btnToggleSidebar");
const btnCloseSidebar = document.getElementById("btnCloseSidebar");
const sidebar = document.getElementById("sidebar");


// Quiz Panel Elements
const currentQuestionNum = document.getElementById("currentQuestionNum");
const totalQuestionsNum = document.getElementById("totalQuestionsNum");
const quizProgressFill = document.getElementById("quizProgressFill");
const questionText = document.getElementById("questionText");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const feedbackText = document.getElementById("feedbackText");
const feedbackExplanation = document.getElementById("feedbackExplanation");
const btnNextQuestion = document.getElementById("btnNextQuestion");
const quizEndScreen = document.getElementById("quizEndScreen");
const endQuizScore = document.getElementById("endQuizScore");
const endQuizAccuracy = document.getElementById("endQuizAccuracy");
const btnRestartQuiz = document.getElementById("btnRestartQuiz");

// Dashboard Stats Elements
const statChaptersDone = document.getElementById("statChaptersDone");
const statQuestionsAnswered = document.getElementById("statQuestionsAnswered");
const statAccuracy = document.getElementById("statAccuracy");
const statStreak = document.getElementById("statStreak");
const headerProgressFill = document.getElementById("headerProgressFill");
const headerProgressPercentage = document.getElementById("headerProgressPercentage");

// ==========================================
// 4. MAIN INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Initialize Theme
    initTheme();
    
    // Render Components
    renderSidebarSyllabus();
    
    // Calculate & Display User Progress Stats
    calculateProgress();
    updateStreak();
    
    // Load first topic defaults on open
    openStudyDrawer("ch1_nouns_pdf");
    
    // Attach Event Listeners
    setupEventListeners();
    
    // Render Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
});

// ==========================================
// 5. FUNCTIONS
// ==========================================

// --- Theme Setup ---
function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
}

// --- Streak Counter Logic ---
function updateStreak() {
    const today = new Date().toDateString();
    
    if (lastActiveDate === null) {
        dailyStreak = 1;
    } else {
        const lastDate = new Date(lastActiveDate);
        const diffTime = Math.abs(new Date(today) - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            dailyStreak += 1;
        } else if (diffDays > 1) {
            dailyStreak = 1;
        }
    }
    
    localStorage.setItem("dailyStreak", dailyStreak);
    localStorage.setItem("lastActiveDate", today);
    if (statStreak) statStreak.textContent = `${dailyStreak} ngày`;
}

// --- Render Sidebar Tree TOC Syllabus ---
function renderSidebarSyllabus() {
    sidebarChaptersList.innerHTML = "";
    
    grammarData.forEach(chapter => {
        const chapterGroup = document.createElement("div");
        chapterGroup.className = "sidebar-chapter-group";
        
        // Expand the first chapter by default
        if (chapter.id === "ch1") {
            chapterGroup.classList.add("open");
        }
        
        let topicsHTML = "";
        chapter.topics.forEach(topic => {
            const firstSub = topic.subsections && topic.subsections[0];
            if (!firstSub) return;
            
            const isCompleted = completedItems.includes(firstSub.id);
            const completedClass = isCompleted ? "completed" : "";
            const subId = firstSub.id;
            
            // Check if there is an exercise subsection in this topic
            const exerciseSub = topic.subsections && topic.subsections.find(s => s.type === "exercise");
            const exerciseHtml = exerciseSub ? `
                <div class="topic-practice-btn" data-exercise-sub-id="${exerciseSub.id}">
                    <i data-lucide="play" style="width: 10px; height: 10px;"></i>
                    <span>Luyện tập</span>
                </div>
            ` : '';
            
            topicsHTML += `
                <div class="sidebar-topic-link ${completedClass}" data-sub-id="${subId}" data-topic-id="${topic.title}">
                    <div class="topic-link-main">
                        <span class="topic-title-text">${topic.title}</span>
                        <div class="topic-status">
                            <span class="status-dot"></span>
                        </div>
                    </div>
                    ${exerciseHtml}
                </div>
            `;
        });
        
        chapterGroup.innerHTML = `
            <div class="sidebar-chapter-header">
                <span class="chapter-title-text">${chapter.num}: ${chapter.title.split(" (")[0]}</span>
                <i data-lucide="chevron-right" class="caret-icon"></i>
            </div>
            <div class="sidebar-topics-list">
                ${topicsHTML}
            </div>
        `;
        
        // Accordion click toggle
        const header = chapterGroup.querySelector(".sidebar-chapter-header");
        header.addEventListener("click", () => {
            const isOpen = chapterGroup.classList.contains("open");
            
            if (!isOpen) {
                document.querySelectorAll(".sidebar-chapter-group").forEach(g => g.classList.remove("open"));
                chapterGroup.classList.add("open");
            } else {
                chapterGroup.classList.remove("open");
            }
        });
        
        // Click topics inside chapter group
        chapterGroup.querySelectorAll(".sidebar-topic-link").forEach(link => {
            link.addEventListener("click", (e) => {
                e.stopPropagation();
                
                // If they specifically clicked on the Luyện tập button
                const practiceBtn = e.target.closest(".topic-practice-btn");
                if (practiceBtn) {
                    const exerciseSubId = practiceBtn.getAttribute("data-exercise-sub-id");
                    openStudyDrawer(exerciseSubId);
                } else {
                    const subId = link.getAttribute("data-sub-id");
                    openStudyDrawer(subId);
                }
                
                // On mobile, close sidebar automatically
                if (window.innerWidth <= 992) {
                    sidebar.classList.remove("open");
                }
            });
        });
        
        sidebarChaptersList.appendChild(chapterGroup);
    });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// --- Global Progress & Stats Engine ---
function calculateProgress() {
    let totalLessons = 0;
    let completedLessons = 0;
    let completedChaptersCount = 0;
    
    grammarData.forEach(chapter => {
        let totalChapterLessons = 0;
        let completedChapterLessons = 0;
        
        chapter.topics.forEach(topic => {
            topic.subsections.forEach(sub => {
                totalLessons++;
                totalChapterLessons++;
                if (completedItems.includes(sub.id)) {
                    completedLessons++;
                    completedChapterLessons++;
                }
            });
        });
        
        if (totalChapterLessons > 0 && completedChapterLessons === totalChapterLessons) {
            completedChaptersCount++;
        }
    });
    
    const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    
    // Update stats UI
    if (statChaptersDone) statChaptersDone.textContent = `${completedChaptersCount} / 9`;
    if (statQuestionsAnswered) statQuestionsAnswered.textContent = totalQuestionsSolved;
    
    const accuracyPercent = totalQuestionsSolved > 0 
        ? Math.round((totalCorrectAnswers / totalQuestionsSolved) * 100) 
        : 0;
    if (statAccuracy) statAccuracy.textContent = `${accuracyPercent}%`;
    
    if (headerProgressFill) headerProgressFill.style.width = `${progressPercent}%`;
    if (headerProgressPercentage) headerProgressPercentage.textContent = `${progressPercent}%`;
    
    // Refresh Tree TOC sidebar completion checkmarks
    renderSidebarSyllabus();
}

// --- Switch focused view between Theory and Practice ---
function switchStudyMode(mode) {
    const theoryPanel = document.querySelector(".theory-panel");
    const practicePanel = document.querySelector(".practice-panel");
    
    if (mode === "theory") {
        // Show Theory, Hide Practice
        theoryPanel.classList.remove("hidden");
        practicePanel.classList.add("hidden");
        
        // Activate Theory button tab, Deactivate Practice
        btnShowTheory.classList.add("active");
        btnShowPractice.classList.remove("active");
    } else if (mode === "practice") {
        // Show Practice, Hide Theory
        practicePanel.classList.remove("hidden");
        theoryPanel.classList.add("hidden");
        
        // Activate Practice button tab, Deactivate Theory
        btnShowPractice.classList.add("active");
        btnShowTheory.classList.remove("active");
        
        // Always re-initialize quiz with the current topic's exercise subsection
        // This ensures correct content is shown when switching between topics
        if (currentExerciseSub) {
            initQuiz(currentExerciseSub);
        }
        
        // Scroll quiz container into view cleanly
        window.scrollTo({ top: document.querySelector(".lesson-toggle-tabs").offsetTop - 20, behavior: "smooth" });
    }
}

// --- Open Immersive Textbook Lesson View ---
function openStudyDrawer(subId) {
    // Find the target subsection and its topic/chapter in the database
    let foundSub = null;
    let foundChapter = null;
    let foundTopic = null;
    
    for (const chapter of grammarData) {
        for (const topic of chapter.topics) {
            for (const sub of topic.subsections) {
                if (sub.id === subId) {
                    foundSub = sub;
                    foundChapter = chapter;
                    foundTopic = topic;
                    break;
                }
            }
            if (foundSub) break;
        }
        if (foundSub) break;
    }
    
    if (!foundSub) return;
    
    // Nếu topic có file exercises.js chưa được nạp → nạp trước, sau đó mở
    if (foundTopic.file && !foundTopic.loaded) {
        loadTopicScript(foundTopic.file, () => {
            proceedOpenStudyDrawer(subId, foundChapter, foundTopic, foundSub);
        });
    } else {
        proceedOpenStudyDrawer(subId, foundChapter, foundTopic, foundSub);
    }
}

function updateLessonHeaderVisibility() {
    const lessonHeader = document.querySelector('.lesson-header-block');
    if (!lessonHeader) return;
    
    const practicePanel = document.getElementById("practicePanel");
    const isPracticeVisible = practicePanel && !practicePanel.classList.contains("hidden");
    
    if (isPracticeVisible) {
        lessonHeader.classList.add("hidden");
    } else {
        lessonHeader.classList.remove("hidden");
    }
}

function proceedOpenStudyDrawer(subId, foundChapter, foundTopic, foundSub) {
    const pdfViewerPanel = document.getElementById("pdfViewerPanel");
    const practicePanel = document.getElementById("practicePanel");
    const pdfContentArea = document.getElementById("pdfContentArea");
    
    // Save current active topic in state
    currentActiveTopic = foundTopic;
    
    if (foundSub.type === "pdf") {
        // Show PDF Viewer, Hide Quiz
        if (pdfViewerPanel) pdfViewerPanel.classList.remove("hidden");
        if (practicePanel) practicePanel.classList.add("hidden");
        
        // Remove any loaded chapter styles
        removeChapterStylesheets();
        
        // Render loading state, then check to render either iframe or placeholder card
        if (pdfContentArea) {
            const pdfUrl = "/" + foundTopic.pdfPath.replace(/^\//, "");
            
            // If running on file:// protocol, show server setup card
            if (window.location.protocol === "file:") {
                renderPdfPlaceholderCard("cors");
            } else {
                // First verify the PDF file exists
                fetch(pdfUrl, { method: "HEAD" }).then(response => {
                    if (!response.ok) {
                        renderPdfPlaceholderCard("missing");
                        return;
                    }
                    
                    // Build a premium PDF viewer using browser's built-in PDF rendering
                    // Uses object > iframe > download link as progressive fallback
                    pdfContentArea.innerHTML = `
                        <!-- PDF Toolbar -->
                        <div id="pdfToolbar" style="
                            display: flex; align-items: center; justify-content: space-between;
                            background: var(--bg-secondary); border: 1px solid var(--border-color);
                            border-radius: 12px; padding: 10px 16px; margin-bottom: 14px;
                            gap: 12px; flex-wrap: wrap;
                        ">
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <span style="font-size: 0.85rem; color: var(--text-secondary); display: flex; align-items: center; gap: 6px;">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                    Tài liệu PDF
                                </span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <a href="${pdfUrl}" download style="
                                    display: inline-flex; align-items: center; gap: 6px;
                                    padding: 7px 14px; border-radius: 8px; font-size: 0.8rem; font-weight: 600;
                                    background: var(--bg-tertiary); border: 1px solid var(--border-color);
                                    color: var(--text-secondary); text-decoration: none; transition: all 0.2s;
                                " onmouseover="this.style.color='var(--text-primary)';this.style.borderColor='var(--border-color-hover)'" 
                                   onmouseout="this.style.color='var(--text-secondary)';this.style.borderColor='var(--border-color)'">
                                    ⬇ Tải về
                                </a>
                                <a href="${pdfUrl}" target="_blank" style="
                                    display: inline-flex; align-items: center; gap: 6px;
                                    padding: 7px 14px; border-radius: 8px; font-size: 0.8rem; font-weight: 600;
                                    background: linear-gradient(135deg, var(--accent-purple), var(--accent-blue));
                                    color: white; text-decoration: none; flex-shrink: 0;
                                    box-shadow: 0 2px 8px rgba(139,92,246,0.3); transition: opacity 0.2s;
                                " onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
                                    ↗ Mở tab mới
                                </a>
                            </div>
                        </div>
                        <!-- PDF viewer container with object+iframe fallback -->
                        <div style="
                            width: 100%; border-radius: 12px; overflow: hidden;
                            border: 1px solid var(--border-color); background: #ffffff;
                        ">
                            <object 
                                data="${pdfUrl}" 
                                type="application/pdf"
                                style="width: 100%; height: 80vh; min-height: 600px; display: block;">
                                <iframe 
                                    src="${pdfUrl}" 
                                    style="width: 100%; height: 80vh; min-height: 600px; border: none; display: block;">
                                    <p style="padding: 20px; text-align: center;">
                                        Trình duyệt không hỗ trợ xem PDF. 
                                        <a href="${pdfUrl}" target="_blank">Bấm vào đây để tải PDF</a>.
                                    </p>
                                </iframe>
                            </object>
                        </div>
                    `;
                }).catch(err => {
                    console.error("PDF fetch error:", err);
                    renderPdfPlaceholderCard("generic");
                });
            }
        }
        
        // errorType: "cors" | "missing" | "generic"
        function renderPdfPlaceholderCard(errorType = "generic") {
            if (!pdfContentArea) return;
            if (errorType === "cors") {
                // Special card for file:// CORS block
                pdfContentArea.innerHTML = `
                    <div class="pdf-placeholder-card" style="max-width: 640px; text-align: left; gap: 18px;">
                        <div style="display: flex; align-items: center; gap: 14px;">
                            <div class="pdf-icon-circle" style="flex-shrink: 0; background: linear-gradient(135deg, #f59e0b, #ef4444);">
                                <i data-lucide="shield-alert"></i>
                            </div>
                            <div>
                                <h3 style="margin: 0 0 6px 0; font-size: 1.1rem;">Trình duyệt chặn tải PDF cục bộ</h3>
                                <p style="margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">
                                    Trang đang mở từ ổ đĩa (<code>file://</code>). Trình duyệt chặn truy cập file PDF vì lý do bảo mật.
                                    Cần chạy qua <strong>máy chủ cục bộ</strong> để xem PDF.
                                </p>
                            </div>
                        </div>

                        <div style="background: linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,130,246,0.1)); border-radius: 12px; padding: 18px; border: 1px solid rgba(139,92,246,0.3); width: 100%;">
                            <p style="font-size: 0.88rem; color: var(--text-primary); margin: 0 0 12px 0; font-weight: 700; display: flex; align-items: center; gap: 6px;">
                                🚀 Cách nhanh nhất — Double-click file này:
                            </p>
                            <div style="background: rgba(0,0,0,0.4); border-radius: 10px; padding: 14px 18px; font-family: 'Courier New', monospace; font-size: 0.88rem; color: #86efac; border: 1px solid rgba(134,239,172,0.2); display: flex; align-items: center; justify-content: space-between;">
                                <span>📄 <strong>start-server.bat</strong></span>
                                <span style="font-size: 0.75rem; color: var(--text-secondary);">(trong thư mục dự án)</span>
                            </div>
                            <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 10px 0 0 0;">
                                File bat sẽ tự động mở <strong>http://localhost:3000</strong> trong trình duyệt. Tất cả PDF sẽ hiển thị bình thường.
                            </p>
                        </div>

                        <div style="background: var(--bg-tertiary); border-radius: 10px; padding: 14px 16px; border: 1px solid var(--border-color); width: 100%;">
                            <p style="font-size: 0.82rem; color: var(--text-secondary); margin: 0 0 10px 0; font-weight: 600;">Hoặc mở Terminal / CMD tại thư mục dự án và gõ:</p>
                            <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 10px 14px; font-family: monospace; font-size: 0.82rem; color: #a5f3fc;">
                                npx serve . -l 3000
                            </div>
                        </div>

                        <div style="display: flex; gap: 10px; width: 100%;">
                            <button onclick="window.location.href='http://localhost:3000'" style="
                                display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px;
                                border-radius: 8px; font-size: 0.85rem; font-weight: 600;
                                background: linear-gradient(135deg, var(--accent-purple), var(--accent-blue));
                                color: white; border: none; cursor: pointer; flex: 1; justify-content: center;
                            ">🌐 Mở localhost:3000</button>
                            <a href="${foundTopic.pdfPath}" target="_blank" style="
                                display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px;
                                border-radius: 8px; font-size: 0.85rem; font-weight: 600;
                                background: var(--bg-tertiary); border: 1px solid var(--border-color);
                                color: var(--text-primary); text-decoration: none; justify-content: center;
                            ">↗ Mở PDF trực tiếp</a>
                        </div>
                    </div>
                `;
            } else if (errorType === "missing") {
                // PDF file doesn't exist yet
                pdfContentArea.innerHTML = `
                    <div class="pdf-placeholder-card" style="max-width: 580px; text-align: left; gap: 16px;">
                        <div style="display: flex; align-items: center; gap: 14px;">
                            <div class="pdf-icon-circle" style="flex-shrink: 0;">
                                <i data-lucide="file-plus"></i>
                            </div>
                            <div>
                                <h3 style="margin: 0 0 6px 0; font-size: 1.1rem;">Chưa có file PDF cho bài này</h3>
                                <p style="margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;">
                                    Tài liệu học tập của <strong>${foundTopic.title}</strong> chưa được thêm vào. Hãy đặt file PDF vào đúng đường dẫn bên dưới.
                                </p>
                            </div>
                        </div>
                        <div style="background: var(--bg-tertiary); border-radius: 10px; padding: 14px 16px; border: 1px solid var(--border-color); width: 100%;">
                            <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 0 0 8px 0; font-weight: 600;">📁 Đường dẫn cần đặt file PDF:</p>
                            <div style="background: rgba(0,0,0,0.3); border-radius: 8px; padding: 10px 14px; font-family: monospace; font-size: 0.82rem; color: #86efac; word-break: break-all;">
                                ${foundTopic.pdfPath}
                            </div>
                        </div>
                    </div>
                `;
            } else {
                // Generic error
                pdfContentArea.innerHTML = `
                    <div class="pdf-placeholder-card">
                        <div class="pdf-icon-circle">
                            <i data-lucide="file-warning"></i>
                        </div>
                        <h3>Không thể tải PDF</h3>
                        <p>Đã xảy ra lỗi khi tải tài liệu <strong>${foundTopic.title}</strong>. Vui lòng kiểm tra lại file PDF tại đường dẫn:</p>
                        <code>${foundTopic.pdfPath}</code>
                        <div class="pdf-btn-group">
                            <a href="${foundTopic.pdfPath}" target="_blank" class="btn-download">
                                 <i data-lucide="external-link"></i>
                                 <span>Mở PDF trong tab mới</span>
                            </a>
                        </div>
                    </div>
                `;
            }
            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }
        }
        
        // Set breadcrumbs & titles
        lessonBreadcrumb.textContent = `${foundChapter.num} > ${foundTopic.title}`;
        lessonTitle.textContent = `${foundTopic.title} (Tài liệu học tập)`;
        
        // Ensure lesson header block is shown
        updateLessonHeaderVisibility();
    } else {
        // Show Quiz, Hide PDF Viewer
        if (pdfViewerPanel) pdfViewerPanel.classList.add("hidden");
        if (practicePanel) practicePanel.classList.remove("hidden");
        
        // Set breadcrumbs & titles
        lessonBreadcrumb.textContent = `${foundChapter.num} > Luyện tập`;
        lessonTitle.textContent = `${foundChapter.num}: Luyện tập ${foundTopic.title}`;
        
        let exerciseSub = foundTopic.subsections.find(s => s.type === 'exercise') || foundSub;
        currentExerciseSub = exerciseSub;
        
        // Reset exercise state and load the exercise/quiz directly
        activeExerciseBlock = null;
        activeQuizQuestions = [];
        currentQuestionIndex = 0;
        quizScore = 0;
        userAnswers = [];
        
        // Load the exercise directly and inject the chapter's custom exercises.css
        loadChapterStylesheet(foundChapter.id, foundTopic);
        // Nạp exercises_logic.js của chương, sau đó khởi tạo bài tập
        loadChapterLogicScript(foundChapter.id, foundTopic, () => {
            initQuiz(exerciseSub);
            updateLessonHeaderVisibility();
        });
    }
    
    // Highlight in Sidebar Tree TOC
    document.querySelectorAll(".sidebar-topic-link").forEach(link => {
        if (link.getAttribute("data-topic-id") === foundTopic.title) {
            link.classList.add("active");
            // Auto expand parent chapter group
            const chapterGroup = link.closest(".sidebar-chapter-group");
            if (chapterGroup && !chapterGroup.classList.contains("open")) {
                chapterGroup.classList.add("open");
            }
        } else {
            link.classList.remove("active");
        }
    });
    
    // Show textbook lesson container
    lessonView.classList.remove("hidden");
    
    // Scroll to top of lesson page smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// --- Dynamic Chapter Stylesheet Loading ---
function removeChapterStylesheets() {
    document.querySelectorAll('[id^="chapter-style-"]').forEach(link => link.remove());
}

function loadChapterStylesheet(chapterId, topic) {
    removeChapterStylesheets();
    
    const cssId = `chapter-style-${chapterId}`;
    let cssPath = "";
    if (topic && topic.file) {
        const parts = topic.file.split('/');
        parts.pop(); // remove 'exercises.js'
        cssPath = parts.join('/') + "/exercises.css";
    } else {
        const chapterNum = chapterId.replace("ch", "");
        cssPath = `chuong_${chapterNum}/exercises.css`;
    }
    
    // Create new stylesheet link
    const link = document.createElement("link");
    link.id = cssId;
    link.rel = "stylesheet";
    link.href = cssPath;
    
    document.head.appendChild(link);
}

// --- Dynamic Chapter Logic Script Loading ---
// Nạp exercises_logic.js của từng chương (chỉ nạp 1 lần, dùng flag)
const _loadedLogicScripts = new Set();

function loadChapterLogicScript(chapterId, topic, callback) {
    const scriptId = `chapter-logic-${chapterId}`;
    let scriptPath = "";
    if (topic && topic.file) {
        const parts = topic.file.split('/');
        parts.pop(); // remove 'exercises.js'
        scriptPath = parts.join('/') + "/exercises_logic.js";
    } else {
        const chapterNum = chapterId.replace("ch", "");
        scriptPath = `chuong_${chapterNum}/exercises_logic.js`;
    }

    // Đã nạp rồi → gọi callback ngay
    if (_loadedLogicScripts.has(scriptPath)) {
        if (typeof callback === "function") callback();
        return;
    }

    // Kiểm tra script đã có trong DOM chưa (tránh duplicate)
    if (document.getElementById(scriptId)) {
        _loadedLogicScripts.add(scriptPath);
        if (typeof callback === "function") callback();
        return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = scriptPath;
    script.onload = () => {
        _loadedLogicScripts.add(scriptPath);
        if (typeof callback === "function") callback();
    };
    script.onerror = () => {
        // Không có file logic → không sao, tiếp tục
        _loadedLogicScripts.add(scriptPath);
        if (typeof callback === "function") callback();
    };
    document.body.appendChild(script);
}

function markItemComplete(itemId) {
    if (!completedItems.includes(itemId)) {
        completedItems.push(itemId);
        localStorage.setItem("completedItems", JSON.stringify(completedItems));
        calculateProgress();
        renderSidebarSyllabus(); // Refresh sidebar checkmarks tree status
    }
}

// --- Quiz Engine Logic ---
function initQuiz(sub) {
    if (!sub) return; // Guard: no exercise subsection available
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    
    // Clean up any custom exercise view (reading/word-practice/construction) from previous session
    const oldCustomView = document.getElementById("customExerciseView");
    if (oldCustomView) oldCustomView.remove();
    
    // Reset state
    activeExerciseBlock = null;
    activeQuizQuestions = [];
    currentQuestionIndex = 0;
    quizScore = 0;
    userAnswers = [];
    
    quizEndScreen.classList.add("hidden");
    quizFeedback.className = "quiz-feedback hidden";
    btnNextQuestion.classList.add("hidden");
    
    // Clean up instruction box and back button if they exist
    const instructionBox = document.getElementById("quizInstructionBox");
    if (instructionBox) instructionBox.classList.add("hidden");
    const backBtn = document.getElementById("quizBackBtn");
    if (backBtn) backBtn.classList.add("hidden");
    
    // Ensure placeholder card is hidden by default
    const placeholder = document.getElementById("quizPlaceholderCard");
    if (placeholder) placeholder.classList.add("hidden");
    
    // Handle completely empty exercises
    if ((!sub.blocks || sub.blocks.length === 0) && (!sub.questions || sub.questions.length === 0)) {
        exerciseSelectionContainer.classList.add("hidden");
        quizPanel.classList.remove("hidden");
        
        // Hide other quiz controls
        document.querySelector(".quiz-panel .quiz-progress").classList.add("hidden");
        document.querySelector(".quiz-panel .question-container").classList.add("hidden");
        const navMap = document.getElementById("quizNavigationMap");
        if (navMap) navMap.classList.add("hidden");
        
        let plc = document.getElementById("quizPlaceholderCard");
        if (!plc) {
            plc = document.createElement("div");
            plc.id = "quizPlaceholderCard";
            plc.className = "quiz-end-screen";
            quizPanel.appendChild(plc);
        }
        plc.classList.remove("hidden");
        plc.innerHTML = `
            <div class="end-icon" style="background: linear-gradient(135deg, var(--accent-amber), var(--accent-purple));">
                <i data-lucide="alert-circle"></i>
            </div>
            <h3 style="margin-top: 1.5rem;">Chưa có bài tập</h3>
            <p style="color: var(--text-secondary); max-width: 400px; margin-top: 0.5rem; line-height: 1.5;">
                Nội dung bài tập của chủ đề này hiện đang được biên soạn. Bài tập mới sẽ sớm được cập nhật và bổ sung tại đây.
            </p>
        `;
        
        const quizActiveTitle = document.getElementById("quizActiveTitle");
        if (quizActiveTitle) quizActiveTitle.textContent = "Luyện tập";
        
        if (typeof lucide !== "undefined") lucide.createIcons();
        return;
    }
    
    // Check if the subsection has multiple exercise blocks
    if (sub.blocks && sub.blocks.length > 0) {
        // Show selection container, hide quiz panel
        exerciseSelectionContainer.classList.remove("hidden");
        quizPanel.classList.add("hidden");
        
        renderExerciseSelection(sub);
    } else {
        // Fallback: If no blocks, play the entire subsection directly
        exerciseSelectionContainer.classList.add("hidden");
        quizPanel.classList.remove("hidden");
        
        // Show quiz controls
        document.querySelector(".quiz-panel .quiz-progress").classList.remove("hidden");
        document.querySelector(".quiz-panel .question-container").classList.remove("hidden");
        
        activeQuizQuestions = sub.questions || [];
        totalQuestionsNum.textContent = activeQuizQuestions.length;
        loadQuestion();
    }
    updateLessonHeaderVisibility();
}

function renderExerciseSelection(sub) {
    const exerciseGrid = document.getElementById("exerciseGrid");
    exerciseGrid.innerHTML = "";
    
    sub.blocks.forEach((block) => {
        const card = document.createElement("div");
        card.className = "exercise-card";
        
        // Determine display info per block type
        const typeConfig = {
            'mcq':          { icon: 'circle-dot',    label: 'Trắc nghiệm',     color: 'var(--accent-blue)',    countText: `${block.questions.length} câu` },
            'reading':      { icon: 'book-open',     label: 'Đọc & Phân tích', color: 'var(--accent-purple)', countText: 'Đọc đoạn văn' },
            'word-practice':{ icon: 'list',          label: 'Luyện từ',         color: 'var(--accent-emerald)',countText: `${(block.wordList || []).length} từ` },
            'construction': { icon: 'pen-line',      label: 'Viết câu',         color: 'var(--accent-amber)',  countText: `${(block.items || []).length} câu` },
        };
        const cfg = typeConfig[block.type] || typeConfig['mcq'];
        
        const isCompleted = completedItems.includes(block.id);
        const badgeHtml = isCompleted
            ? `<span class="exercise-card-badge completed"><i data-lucide="check" style="width:12px;height:12px;display:inline-block;vertical-align:middle;margin-right:2px"></i>Đã xong</span>`
            : `<span class="exercise-card-badge" style="background:rgba(var(--accent-blue-rgb),0.08);color:${cfg.color};border-color:rgba(var(--accent-blue-rgb),0.12)">${cfg.countText}</span>`;
        
        card.innerHTML = `
            <div class="exercise-card-header">
                <div class="exercise-card-type-badge" style="background:rgba(var(--accent-purple-rgb),0.08);color:${cfg.color};">
                    <i data-lucide="${cfg.icon}" style="width:13px;height:13px;"></i>
                    <span>${cfg.label}</span>
                </div>
                <h4 class="exercise-card-title">${block.title}</h4>
                ${badgeHtml}
            </div>
            <p class="exercise-card-instruction">${block.instruction}</p>
            <button class="exercise-card-btn">
                <i data-lucide="play" style="width:14px;height:14px"></i>
                <span>Bắt đầu luyện tập</span>
            </button>
        `;
        
        card.querySelector(".exercise-card-btn").addEventListener("click", () => {
            startBlock(block, sub);
        });
        
        exerciseGrid.appendChild(card);
    });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// --- Route to correct block renderer based on type ---
function startBlock(block, sub) {
    renderWorksheetExercise(block, sub);
}

// ============================================================
// --- UNIFIED PREMIUM INTERACTIVE WORKSHEET RENDERER ---
// ============================================================
function renderWorksheetExercise(block, sub) {
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    
    if (exerciseSelectionContainer) exerciseSelectionContainer.classList.add("hidden");
    if (quizPanel) quizPanel.classList.add("hidden");

    // Remove old custom view if exists
    const oldCustomView = document.getElementById("customExerciseView");
    if (oldCustomView) oldCustomView.remove();

    activeExerciseBlock = block;

    const practicePanel = document.querySelector(".practice-panel");
    if (practicePanel) {
        practicePanel.classList.remove("pinned-worksheet");
    }
    
    const view = document.createElement("div");
    view.id = "customExerciseView";
    view.className = "worksheet-container";

    // Generate badge class
    const typeLabel = {
        'classify': 'Phân loại từ (C/U)',
        'fill-blank': 'Điền vào chỗ trống',
        'inline-choice': 'Lựa chọn trực tiếp',
        'mcq': 'Trắc nghiệm',
        'input-write': 'Tự luận viết câu'
    }[block.type] || 'Luyện tập';

    // Parse instructions for inline parenthetical word list chips
    let parsedInstruction = block.instruction;
    let chipsHtml = '';
    
    // Check if there is a parenthetical list of options or word bank in the instruction
    const listMatch = block.instruction.match(/\(([^)]+)\)/);
    if (listMatch && listMatch[1].includes(',')) {
        // Strip the parenthetical list from the instruction text
        parsedInstruction = block.instruction.replace(/\(([^)]+)\)/g, '').trim();
        
        // Split options by comma
        const optionsList = listMatch[1].split(',').map(o => o.trim());
        chipsHtml = `
            <div class="instruction-word-bank" style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;">
                ${optionsList.map(opt => `<span class="word-bank-chip" draggable="true" style="background: var(--bg-tertiary); border: 1px solid var(--border-color); color: var(--accent-purple); padding: 4px 10px; border-radius: 6px; font-size: 0.82rem; font-weight: 700; display: inline-block;">${opt}</span>`).join('')}
            </div>
        `;
    }

    // Build header HTML
    let headerHtml = `
        <div class="worksheet-header">
            <button class="quiz-back-btn custom-back-btn" id="customBackBtn">
                <i data-lucide="arrow-left"></i> <span>Quay lại</span>
            </button>
            <div class="worksheet-header-body">
                <div class="worksheet-badge ${block.type}">
                    <i data-lucide="help-circle" style="width: 14px; height: 14px;"></i>
                    <span>${typeLabel}</span>
                </div>
                <h3 class="worksheet-title">${block.title}</h3>
                <p class="worksheet-instruction">${parsedInstruction}</p>
                ${chipsHtml}
            </div>
            <button class="btn-pin-header" title="Ghim đề bài">
                <i data-lucide="pin"></i>
            </button>
        </div>
    `;

    // Render questions items
    const isGridLayout = block.type === 'classify';
    let questionsHtml = `<div class="worksheet-sheet${isGridLayout ? ' worksheet-sheet-grid' : ''}">`;
    block.questions.forEach((q, idx) => {
        let questionInteractiveContent = '';
        let rowLayout = true; // Use single horizontal row layout for simple types

        if (block.type === 'classify') {
            questionInteractiveContent = `
                <div class="item-question-prompt" style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <span style="font-weight: 600;">${q.text}</span>
                    <div class="classify-btn-group" data-q-idx="${idx}">
                        <button class="btn-classify" data-val="C">C</button>
                        <button class="btn-classify" data-val="U">U</button>
                    </div>
                </div>
            `;
        } else if (block.type === 'fill-blank') {
            const formattedPrompt = q.prompt.replace(/______/g, `<input type="text" class="worksheet-text-input" placeholder="..." data-q-idx="${idx}" autocomplete="off" spellcheck="false">`);
            questionInteractiveContent = `
                <div class="item-question-prompt" style="font-size: 0.95rem; color: var(--text-primary);">
                    ${formattedPrompt}
                </div>
            `;
        } else if (block.type === 'inline-choice') {
            const choiceRegex = /\[([^\]]+)\]/g;
            let formattedPrompt = q.prompt;
            let choiceMatch = choiceRegex.exec(q.prompt);
            if (choiceMatch) {
                const options = choiceMatch[1].split('/');
                const optionsButtons = `
                    <span class="inline-choice-container" data-q-idx="${idx}">
                        ${options.map(opt => `<button class="btn-inline-opt" data-val="${opt.trim()}">${opt.trim()}</button>`).join('')}
                    </span>
                `;
                formattedPrompt = q.prompt.replace(choiceRegex, optionsButtons);
            }
            questionInteractiveContent = `
                <div class="item-question-prompt" style="font-size: 0.95rem; color: var(--text-primary);">
                    ${formattedPrompt}
                </div>
            `;
        } else if (block.type === 'mcq') {
            rowLayout = false; // MCQ has prompt + option grid, so it needs a multi-row block layout
            questionInteractiveContent = `
                <div class="mcq-options-grid" data-q-idx="${idx}" style="margin-top: 4px;">
                    <div class="mcq-opt-card" data-val="0">A. ${q.options[0]}</div>
                    <div class="mcq-opt-card" data-val="1">B. ${q.options[1]}</div>
                    <div class="mcq-opt-card" data-val="2">C. ${q.options[2]}</div>
                    <div class="mcq-opt-card" data-val="3">D. ${q.options[3]}</div>
                </div>
            `;
        } else if (block.type === 'input-write') {
            rowLayout = false; // Tự luận viết câu also fits better on separate lines
            questionInteractiveContent = `
                <div class="input-write-row" style="width: 100%;">
                    <div style="font-size: 0.95rem; font-weight: 500; color: var(--text-primary); margin-bottom: 6px;">${q.prompt}</div>
                    <div style="display: flex; gap: 10px; width: 100%;">
                        <input type="text" class="worksheet-wide-input" placeholder="Nhập câu trả lời của bạn..." data-q-idx="${idx}" autocomplete="off" spellcheck="false">
                    </div>
                </div>
            `;
        }

        if (rowLayout) {
            // Draw clean single horizontal row on wide screens
            questionsHtml += `
                <div class="worksheet-item" id="witem_${idx}">
                    <div class="item-main-row">
                        <div class="item-left-content">
                            <span class="item-number">${idx + 1}</span>
                            ${questionInteractiveContent}
                        </div>
                        <button class="btn-check-item active" data-check-idx="${idx}">
                            <i data-lucide="help-circle" style="width:12px;height:12px"></i>
                            <span>Kiểm tra</span>
                        </button>
                    </div>
                    
                    <div class="item-explanation-box hidden" id="wexplain_${idx}" style="margin-top: 4px;">
                        <div style="font-weight: 700; margin-bottom: 4px; color: var(--text-primary); font-size: 0.8rem;">
                            <i data-lucide="info" style="width: 12px; height: 12px; display: inline-block; vertical-align: middle; margin-right: 2px;"></i>
                            Giải thích:
                        </div>
                        <div style="font-size: 0.82rem;">${q.explanation}</div>
                    </div>
                </div>
            `;
        } else {
            // Draw compact block layout
            questionsHtml += `
                <div class="worksheet-item" id="witem_${idx}">
                    <div class="item-header-row" style="justify-content: space-between; width: 100%;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span class="item-number">${idx + 1}</span>
                            ${block.type === 'mcq' ? `<div style="font-size: 0.95rem; font-weight: 600; color: var(--text-primary);">${q.question}</div>` : ''}
                        </div>
                        <button class="btn-check-item active" data-check-idx="${idx}">
                            <i data-lucide="help-circle" style="width:12px;height:12px"></i>
                            <span>Kiểm tra</span>
                        </button>
                    </div>
                    
                    ${questionInteractiveContent}
                    
                    <div class="item-explanation-box hidden" id="wexplain_${idx}" style="margin-top: 4px;">
                        <div style="font-weight: 700; margin-bottom: 4px; color: var(--text-primary); font-size: 0.8rem;">
                            <i data-lucide="info" style="width: 12px; height: 12px; display: inline-block; vertical-align: middle; margin-right: 2px;"></i>
                            Giải thích:
                        </div>
                        <div style="font-size: 0.82rem;">${q.explanation}</div>
                    </div>
                </div>
            `;
        }
    });
    questionsHtml += '</div>';

    // Build master submit bottom HTML
    const masterActionsHtml = `
        <div class="worksheet-master-actions">
            <button class="btn-master-submit" id="btnMasterSubmit">
                <i data-lucide="check-square"></i>
                <span>Nộp bài &amp; Xem kết quả</span>
            </button>
            <div class="worksheet-results-card hidden" id="worksheetResultsCard">
                <div class="results-score-circle" id="resultsScoreCircle">0%</div>
                <h3>Chúc mừng bạn đã hoàn thành bài tập!</h3>
                <div class="results-stats-row">
                    <div class="results-stat-box">
                        <span class="results-stat-val" id="resultsCorrectCount">0/0</span>
                        <span class="results-stat-lbl">Đúng</span>
                    </div>
                    <div class="results-stat-box">
                        <span class="results-stat-val" id="resultsPointAdd">+0 XP</span>
                        <span class="results-stat-lbl">Tích lũy</span>
                    </div>
                </div>
                <button class="btn-worksheet-reset" id="btnWorksheetReset" style="margin-top: 12px;">
                    <i data-lucide="refresh-cw"></i>
                    <span>Làm lại từ đầu</span>
                </button>
            </div>
        </div>
    `;

    view.innerHTML = headerHtml + questionsHtml + masterActionsHtml;
    practicePanel.appendChild(view);

    // Track user answers locally for this sheet
    const currentAnswers = {};

    // Attach interaction listeners based on block type
    if (block.type === 'classify') {
        view.querySelectorAll(".btn-classify").forEach(btn => {
            btn.addEventListener("click", () => {
                const qIdx = btn.parentElement.getAttribute("data-q-idx");
                const val = btn.getAttribute("data-val");
                
                // Toggle selection
                btn.parentElement.querySelectorAll(".btn-classify").forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                
                currentAnswers[qIdx] = val;
            });
        });
    } else if (block.type === 'fill-blank') {
        view.querySelectorAll(".worksheet-text-input").forEach(input => {
            input.addEventListener("input", (e) => {
                const qIdx = input.getAttribute("data-q-idx");
                currentAnswers[qIdx] = e.target.value.trim();
            });
        });
    } else if (block.type === 'inline-choice') {
        view.querySelectorAll(".btn-inline-opt").forEach(btn => {
            btn.addEventListener("click", () => {
                const qIdx = btn.parentElement.getAttribute("data-q-idx");
                const val = btn.getAttribute("data-val");
                
                btn.parentElement.querySelectorAll(".btn-inline-opt").forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                
                currentAnswers[qIdx] = val;
            });
        });
    } else if (block.type === 'mcq') {
        view.querySelectorAll(".mcq-opt-card").forEach(card => {
            card.addEventListener("click", () => {
                const qIdx = card.parentElement.getAttribute("data-q-idx");
                const val = parseInt(card.getAttribute("data-val"));
                
                card.parentElement.querySelectorAll(".mcq-opt-card").forEach(c => c.classList.remove("selected"));
                card.classList.add("selected");
                
                currentAnswers[qIdx] = val;
            });
        });
    } else if (block.type === 'input-write') {
        view.querySelectorAll(".worksheet-wide-input").forEach(input => {
            input.addEventListener("input", (e) => {
                const qIdx = input.getAttribute("data-q-idx");
                currentAnswers[qIdx] = e.target.value.trim();
            });
        });
    }

    // Attach check item listeners
    view.querySelectorAll(".btn-check-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-check-idx"));
            checkSingleItem(idx);
        });
    });

    function checkSingleItem(idx) {
        const itemElement = document.getElementById(`witem_${idx}`);
        const explainBox = document.getElementById(`wexplain_${idx}`);
        const q = block.questions[idx];
        const userAns = currentAnswers[idx];

        let isCorrect = false;

        if (userAns === undefined) {
            alert(`Vui lòng chọn hoặc nhập câu trả lời cho câu số ${idx + 1} trước khi kiểm tra!`);
            return;
        }

        if (typeof block.onCheckQuestion === "function") {
            isCorrect = block.onCheckQuestion(idx, userAns, q);
        } else if (block.type === 'classify' || block.type === 'inline-choice') {
            isCorrect = (userAns.toLowerCase() === q.answer.toLowerCase());
        } else if (block.type === 'fill-blank' || block.type === 'input-write') {
            // Case-insensitive, strip punctuation comparison
            const cleanUser = userAns.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").replace(/\s+/g," ").trim();
            const cleanCorrect = q.answer.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").replace(/\s+/g," ").trim();
            
            // Support multiple correct options split by / (e.g. "think / was" or "remembers / remember")
            if (cleanCorrect.includes('/')) {
                const opts = cleanCorrect.split('/').map(o => o.trim());
                isCorrect = opts.some(opt => cleanUser.includes(opt) || opt.includes(cleanUser));
            } else {
                isCorrect = (cleanUser === cleanCorrect);
            }
        } else if (block.type === 'mcq') {
            isCorrect = (userAns === q.answer);
        }

        // Apply correct/incorrect classes
        if (isCorrect) {
            itemElement.classList.remove("incorrect");
            itemElement.classList.add("correct");
        } else {
            itemElement.classList.remove("correct");
            itemElement.classList.add("incorrect");
        }

        // Reveal explanation box
        if (explainBox) {
            explainBox.classList.remove("hidden");
        }
    }

    // Attach Master Submit listener
    const btnMasterSubmit = document.getElementById("btnMasterSubmit");
    const resultsCard = document.getElementById("worksheetResultsCard");
    btnMasterSubmit.addEventListener("click", () => {
        let correctCount = 0;
        const total = block.questions.length;

        // Check each question
        block.questions.forEach((q, idx) => {
            const itemElement = document.getElementById(`witem_${idx}`);
            const explainBox = document.getElementById(`wexplain_${idx}`);
            const userAns = currentAnswers[idx];

            let isCorrect = false;

            if (userAns !== undefined) {
                if (typeof block.onCheckQuestion === "function") {
                    isCorrect = block.onCheckQuestion(idx, userAns, q);
                } else if (block.type === 'classify' || block.type === 'inline-choice') {
                    isCorrect = (userAns.toLowerCase() === q.answer.toLowerCase());
                } else if (block.type === 'fill-blank' || block.type === 'input-write') {
                    const cleanUser = userAns.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").replace(/\s+/g," ").trim();
                    const cleanCorrect = q.answer.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").replace(/\s+/g," ").trim();
                    if (cleanCorrect.includes('/')) {
                        const opts = cleanCorrect.split('/').map(o => o.trim());
                        isCorrect = opts.some(opt => cleanUser.includes(opt) || opt.includes(cleanUser));
                    } else {
                        isCorrect = (cleanUser === cleanCorrect);
                    }
                } else if (block.type === 'mcq') {
                    isCorrect = (userAns === q.answer);
                }
            }

            if (isCorrect) {
                correctCount++;
                if (itemElement) {
                    itemElement.classList.remove("incorrect");
                    itemElement.classList.add("correct");
                }
            } else {
                if (itemElement) {
                    itemElement.classList.remove("correct");
                    itemElement.classList.add("incorrect");
                }
            }

            // Open all explanations!
            if (explainBox) explainBox.classList.remove("hidden");
        });

        // Calculate and render results details
        const percent = Math.round((correctCount / total) * 100);
        document.getElementById("resultsScoreCircle").textContent = `${percent}%`;
        document.getElementById("resultsCorrectCount").textContent = `${correctCount} / ${total}`;
        
        const points = correctCount * 15;
        document.getElementById("resultsPointAdd").textContent = `+${points} XP`;

        // Update global profile scores
        totalQuestionsSolved += total;
        totalCorrectAnswers += correctCount;
        localStorage.setItem("totalQuestionsSolved", totalQuestionsSolved);
        localStorage.setItem("totalCorrectAnswers", totalCorrectAnswers);
        calculateProgress();

        // Reveal results card, hide submit button
        resultsCard.classList.remove("hidden");
        btnMasterSubmit.classList.add("hidden");

        // Mark block completed in profile
        markItemComplete(block.id);

        // If all blocks are completed, mark the exercise subsection complete
        const activeSub = getActiveExerciseSub();
        if (activeSub && activeSub.blocks) {
            const allCompleted = activeSub.blocks.every(b => completedItems.includes(b.id));
            if (allCompleted) {
                markItemComplete(activeSub.id);
            }
        }

        // Scroll results card into view
        resultsCard.scrollIntoView({ behavior: "smooth" });
    });

    // Reset button
    const btnWorksheetReset = document.getElementById("btnWorksheetReset");
    btnWorksheetReset.addEventListener("click", () => {
        renderWorksheetExercise(block, sub);
    });

    // Back Button in worksheet
    view.querySelector("#customBackBtn").addEventListener("click", () => {
        view.remove();
        if (practicePanel) {
            practicePanel.classList.remove("pinned-worksheet");
        }
        exerciseSelectionContainer.classList.remove("hidden");
        updateLessonHeaderVisibility();
    });

    // Setup Drag-and-Drop and Double-Click actions: Delegate to block's onRendered lifecycle hook, or fallback to standard setup
    if (typeof block.onRendered === "function") {
        block.onRendered(view, currentAnswers, inputs, chips);
    } else {
        if (chips.length > 0 && inputs.length > 0) {
            setupStandardDragAndDrop(chips, inputs, currentAnswers);
        }
    }

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
    updateLessonHeaderVisibility();

}

// --- Standard Drag & Drop Helper ---
function setupStandardDragAndDrop(chips, inputs, currentAnswers) {
    chips.forEach(chip => {
        chip.addEventListener("dragstart", (e) => {
            chip.classList.add("dragging");
            e.dataTransfer.setData("text/plain", chip.textContent.trim());
            e.dataTransfer.dropEffect = "copy";
            e.dataTransfer.effectAllowed = "copyMove";
        });

        chip.addEventListener("dragend", () => {
            chip.classList.remove("dragging");
        });

        // Double-click to auto-fill the first available empty input blank
        chip.addEventListener("dblclick", () => {
            const val = chip.textContent.trim();
            const firstEmptyInput = Array.from(inputs).find(input => !input.value.trim());
            if (firstEmptyInput) {
                firstEmptyInput.value = val;
                const qIdx = firstEmptyInput.getAttribute("data-q-idx");
                currentAnswers[qIdx] = val;
                
                // Dispatch input event to sync state
                firstEmptyInput.dispatchEvent(new Event("input"));
                
                // Play splash flash micro-animation
                firstEmptyInput.classList.add("filled-flash");
                setTimeout(() => firstEmptyInput.classList.remove("filled-flash"), 400);
            }
        });
    });

    inputs.forEach(input => {
        input.addEventListener("dragover", (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "copy";
        });

        input.addEventListener("dragenter", () => {
            input.classList.add("drag-over");
        });

        input.addEventListener("dragleave", () => {
            input.classList.remove("drag-over");
        });

        input.addEventListener("drop", (e) => {
            e.preventDefault();
            input.classList.remove("drag-over");
            
            const text = e.dataTransfer.getData("text/plain");
            if (text) {
                input.value = text;
                const qIdx = input.getAttribute("data-q-idx");
                currentAnswers[qIdx] = text;
                
                // Dispatch input event to sync state
                input.dispatchEvent(new Event("input"));
                
                // Play splash flash micro-animation
                input.classList.add("filled-flash");
                setTimeout(() => input.classList.remove("filled-flash"), 400);
            }
        });
    });
}

// ============================================================
// --- READING EXERCISE RENDERER (Bài tập I, II) ---
// ============================================================
function renderReadingExercise(block, sub) {
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    exerciseSelectionContainer.classList.add("hidden");
    quizPanel.classList.add("hidden");

    // Remove old view if exists
    const oldView = document.getElementById("customExerciseView");
    if (oldView) oldView.remove();

    const practicePanel = document.querySelector(".practice-panel");

    // Build Reading exercise UI
    const view = document.createElement("div");
    view.id = "customExerciseView";
    view.className = "custom-exercise-view";

    // Identify whether this is I (classification) or II (functions)
    const isClassification = block.id.includes('_i');
    const ak = block.answerKey;

    let answerHtml = '';
    if (isClassification && ak) {
        answerHtml = `
        <div class="answer-reveal-section hidden" id="answerReveal">
            <div class="answer-section-title"><i data-lucide="check-square" style="width:16px;height:16px"></i> Đáp án mẫu - Phân loại danh từ</div>
            <div class="classification-grid">
                <div class="class-item"><div class="class-label proper">Proper Nouns</div><div class="class-words">${ak.properNouns && ak.properNouns.length > 0 ? ak.properNouns.join(', ') : '<em>Không có trong đoạn văn này</em>'}</div></div>
                <div class="class-item"><div class="class-label common">Common Nouns</div><div class="class-words">${(ak.commonNouns || []).join(', ')}</div></div>
                <div class="class-item"><div class="class-label concrete">Concrete Nouns</div><div class="class-words">${(ak.concreteNouns || []).join(', ')}</div></div>
                <div class="class-item"><div class="class-label abstract">Abstract Nouns</div><div class="class-words">${(ak.abstractNouns || []).join(', ')}</div></div>
                <div class="class-item"><div class="class-label countable">Countable Nouns</div><div class="class-words">${(ak.countableNouns || []).join(', ')}</div></div>
                <div class="class-item"><div class="class-label uncountable">Uncountable Nouns</div><div class="class-words">${(ak.uncountableNouns || []).join(', ')}</div></div>
            </div>
        </div>`;
    } else if (ak) {
        // Functions of nouns (Bài II)
        answerHtml = `
        <div class="answer-reveal-section hidden" id="answerReveal">
            <div class="answer-section-title"><i data-lucide="check-square" style="width:16px;height:16px"></i> Đáp án mẫu - Chức năng của danh từ</div>
            <div class="function-grid">
                <div class="func-item"><div class="func-label subject">Chủ ngữ (Subject)</div><div class="func-words">${(ak.subject || []).join(', ')}</div></div>
                <div class="func-item"><div class="func-label object">Tân ngữ (Object)</div><div class="func-words">${(ak.object || []).join(', ')}</div></div>
                <div class="func-item"><div class="func-label complement">Bổ ngữ (Complement)</div><div class="func-words">${(ak.complement || []).join(', ')}</div></div>
                <div class="func-item"><div class="func-label prep-obj">Tân ngữ của giới từ</div><div class="func-words">${(ak.prepositionalObject || []).join(', ')}</div></div>
            </div>
        </div>`;
    }

    // Format passage with highlighted nouns
    const passageFormatted = (block.passage || '').replace(/\n/g, '<br>');

    view.innerHTML = `
        <div class="custom-exercise-header" style="display: flex; gap: 16px; align-items: flex-start;">
            <button class="quiz-back-btn custom-back-btn" id="customBackBtn" style="margin-bottom: 0; flex-shrink: 0;">
                <i data-lucide="arrow-left"></i> <span>Quay lại</span>
            </button>
            <div style="flex-grow: 1;">
                <div class="custom-ex-type-tag reading-tag"><i data-lucide="book-open" style="width:13px;height:13px"></i> Đọc &amp; Phân tích</div>
                <h3 class="custom-ex-title" style="margin-top: 4px;">${block.title}</h3>
                <p class="custom-ex-instruction">${block.instruction}</p>
            </div>
        </div>
        <div class="passage-container">
            <div class="passage-label"><i data-lucide="file-text" style="width:14px;height:14px"></i> Đoạn văn</div>
            <div class="passage-text">${passageFormatted}</div>
        </div>
        <div class="reading-steps">
            <div class="step-item active-step">
                <div class="step-num">1</div>
                <div class="step-text">Đọc kỹ đoạn văn và tự xác định các danh từ</div>
            </div>
            <div class="step-item">
                <div class="step-num">2</div>
                <div class="step-text">Phân loại theo yêu cầu bài tập</div>
            </div>
            <div class="step-item">
                <div class="step-num">3</div>
                <div class="step-text">Nhấn "Xem đáp án mẫu" để đối chiếu</div>
            </div>
        </div>
        <div class="custom-exercise-actions">
            <button class="btn-reveal-answer" id="btnRevealAnswer">
                <i data-lucide="eye" style="width:16px;height:16px"></i>
                Xem đáp án mẫu
            </button>
            <button class="btn-mark-done ${completedItems.includes(block.id) ? 'done' : ''}" id="btnMarkReadingDone">
                <i data-lucide="${completedItems.includes(block.id) ? 'check-circle-2' : 'circle'}" style="width:16px;height:16px"></i>
                ${completedItems.includes(block.id) ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
            </button>
        </div>
        ${answerHtml}
    `;

    practicePanel.appendChild(view);

    // Events
    view.querySelector("#customBackBtn").addEventListener("click", () => {
        view.remove();
        exerciseSelectionContainer.classList.remove("hidden");
        updateLessonHeaderVisibility();
    });

    view.querySelector("#btnRevealAnswer").addEventListener("click", () => {
        const revealSection = document.getElementById("answerReveal");
        if (revealSection) {
            revealSection.classList.remove("hidden");
            revealSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });

    const markBtn = view.querySelector("#btnMarkReadingDone");
    markBtn.addEventListener("click", () => {
        markItemComplete(block.id);
        markBtn.classList.add("done");
        markBtn.innerHTML = `<i data-lucide="check-circle-2" style="width:16px;height:16px"></i> Đã hoàn thành`;
        if (typeof lucide !== "undefined") lucide.createIcons();
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
    updateLessonHeaderVisibility();
}

// ============================================================
// --- WORD PRACTICE RENDERER (Bài tập III, IV) ---
// ============================================================
function renderWordPractice(block, sub) {
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    exerciseSelectionContainer.classList.add("hidden");
    quizPanel.classList.add("hidden");

    const oldView = document.getElementById("customExerciseView");
    if (oldView) oldView.remove();

    const practicePanel = document.querySelector(".practice-panel");
    const view = document.createElement("div");
    view.id = "customExerciseView";
    view.className = "custom-exercise-view";

    const isPlural = block.id.includes('_iii'); // Bài III: plural forms
    const ak = block.answerKey;

    let answerHtml = '';
    if (isPlural && ak) {
        // Bài III: group by pronunciation
        answerHtml = `
        <div class="answer-reveal-section hidden" id="answerReveal">
            <div class="answer-section-title"><i data-lucide="check-square" style="width:16px;height:16px"></i> Đáp án mẫu - Phân nhóm theo phát âm</div>
            <div class="pronunciation-groups">
                <div class="pron-group iz-group">
                    <div class="pron-label">/ɪz/</div>
                    <div class="pron-desc">${ak.pronunciation_iz.label}</div>
                    <div class="pron-words">${ak.pronunciation_iz.words.map(w => `<span class="word-chip">${w}</span>`).join('')}</div>
                </div>
                <div class="pron-group s-group">
                    <div class="pron-label">/s/</div>
                    <div class="pron-desc">${ak.pronunciation_s.label}</div>
                    <div class="pron-words">${ak.pronunciation_s.words.map(w => `<span class="word-chip">${w}</span>`).join('')}</div>
                </div>
                <div class="pron-group z-group">
                    <div class="pron-label">/z/</div>
                    <div class="pron-desc">${ak.pronunciation_z.label}</div>
                    <div class="pron-words">${ak.pronunciation_z.words.map(w => `<span class="word-chip">${w}</span>`).join('')}</div>
                </div>
            </div>
        </div>`;
    } else if (Array.isArray(ak)) {
        // Bài IV: Vietnamese equivalents table
        const rows = ak.map(item => `
            <tr>
                <td class="word-col"><strong>${item.word}</strong></td>
                <td class="sv-col"><span class="form-chip singular">${item.word.toLowerCase()}</span> – ${item.singular_vn}</td>
                <td class="sv-col"><span class="form-chip plural">${item.word.toLowerCase()}s</span> – ${item.plural_vn}</td>
            </tr>
        `).join('');
        answerHtml = `
        <div class="answer-reveal-section hidden" id="answerReveal">
            <div class="answer-section-title"><i data-lucide="check-square" style="width:16px;height:16px"></i> Đáp án mẫu - Nghĩa tiếng Việt</div>
            <div class="equiv-table-wrapper">
                <table class="equiv-table">
                    <thead><tr><th>Từ</th><th>Số ít (singular)</th><th>Số nhiều (plural)</th></tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
        </div>`;
    }

    const wordListHtml = (block.wordList || []).map(w =>
        `<span class="practice-word-chip">${w}</span>`
    ).join('');

    view.innerHTML = `
        <div class="custom-exercise-header" style="display: flex; gap: 16px; align-items: flex-start;">
            <button class="quiz-back-btn custom-back-btn" id="customBackBtn" style="margin-bottom: 0; flex-shrink: 0;">
                <i data-lucide="arrow-left"></i> <span>Quay lại</span>
            </button>
            <div style="flex-grow: 1;">
                <div class="custom-ex-type-tag word-tag"><i data-lucide="list" style="width:13px;height:13px"></i> Luyện từ</div>
                <h3 class="custom-ex-title" style="margin-top: 4px;">${block.title}</h3>
                <p class="custom-ex-instruction">${block.instruction}</p>
            </div>
        </div>
        <div class="word-list-container">
            <div class="word-list-label"><i data-lucide="layers" style="width:14px;height:14px"></i> Danh sách từ cần làm (${(block.wordList || []).length} từ)</div>
            <div class="word-chips-group">${wordListHtml}</div>
        </div>
        <div class="reading-steps">
            <div class="step-item active-step">
                <div class="step-num">1</div>
                <div class="step-text">${isPlural ? 'Viết dạng số nhiều của từng từ vào vở' : 'Tìm nghĩa tiếng Việt của mỗi từ (số ít và số nhiều)'}</div>
            </div>
            <div class="step-item">
                <div class="step-num">2</div>
                <div class="step-text">${isPlural ? 'Phân nhóm theo cách phát âm đuôi -s/-es' : 'Chú ý sự thay đổi nghĩa khi dùng số nhiều'}</div>
            </div>
            <div class="step-item">
                <div class="step-num">3</div>
                <div class="step-text">Xem đáp án mẫu để đối chiếu kết quả</div>
            </div>
        </div>
        <div class="custom-exercise-actions">
            <button class="btn-reveal-answer" id="btnRevealAnswer">
                <i data-lucide="eye" style="width:16px;height:16px"></i>
                Xem đáp án mẫu
            </button>
            <button class="btn-mark-done ${completedItems.includes(block.id) ? 'done' : ''}" id="btnMarkWordDone">
                <i data-lucide="${completedItems.includes(block.id) ? 'check-circle-2' : 'circle'}" style="width:16px;height:16px"></i>
                ${completedItems.includes(block.id) ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
            </button>
        </div>
        ${answerHtml}
    `;

    practicePanel.appendChild(view);

    view.querySelector("#customBackBtn").addEventListener("click", () => {
        view.remove();
        exerciseSelectionContainer.classList.remove("hidden");
        updateLessonHeaderVisibility();
    });

    view.querySelector("#btnRevealAnswer").addEventListener("click", () => {
        const r = document.getElementById("answerReveal");
        if (r) { r.classList.remove("hidden"); r.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    });

    const markBtn = view.querySelector("#btnMarkWordDone");
    markBtn.addEventListener("click", () => {
        markItemComplete(block.id);
        markBtn.classList.add("done");
        markBtn.innerHTML = `<i data-lucide="check-circle-2" style="width:16px;height:16px"></i> Đã hoàn thành`;
        if (typeof lucide !== "undefined") lucide.createIcons();
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
    updateLessonHeaderVisibility();
}

// ============================================================
// --- CONSTRUCTION EXERCISE RENDERER (Bài tập VI, VII) ---
// ============================================================
function renderConstructionExercise(block, sub) {
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    exerciseSelectionContainer.classList.add("hidden");
    quizPanel.classList.add("hidden");

    const oldView = document.getElementById("customExerciseView");
    if (oldView) oldView.remove();

    const practicePanel = document.querySelector(".practice-panel");
    const view = document.createElement("div");
    view.id = "customExerciseView";
    view.className = "custom-exercise-view";

    const items = block.items || [];
    let allRevealed = false;

    const itemsHtml = items.map((item, idx) => `
        <div class="construction-item" id="citem_${idx}">
            <div class="construction-prompt">
                <span class="item-num">${idx + 1}</span>
                <span class="item-prompt-text">${item.prompt.replace(/\n/g, '<br>')}</span>
            </div>
            <div class="construction-input-row">
                <input type="text" class="construction-input" placeholder="Viết câu trả lời của bạn..." data-idx="${idx}" autocomplete="off" spellcheck="false">
                <button class="btn-check-item" data-idx="${idx}">
                    <i data-lucide="check" style="width:14px;height:14px"></i>
                    Kiểm tra
                </button>
            </div>
            <div class="construction-feedback hidden" id="cfeedback_${idx}">
                <div class="answer-reveal-line">
                    <i data-lucide="lightbulb" style="width:14px;height:14px;color:var(--accent-amber)"></i>
                    <span class="answer-label">Đáp án mẫu:</span>
                    <span class="answer-text">${item.answer}</span>
                </div>
            </div>
        </div>
    `).join('');

    view.innerHTML = `
        <div class="custom-exercise-header" style="display: flex; gap: 16px; align-items: flex-start;">
            <button class="quiz-back-btn custom-back-btn" id="customBackBtn" style="margin-bottom: 0; flex-shrink: 0;">
                <i data-lucide="arrow-left"></i> <span>Quay lại</span>
            </button>
            <div style="flex-grow: 1;">
                <div class="custom-ex-type-tag construction-tag"><i data-lucide="pen-line" style="width:13px;height:13px"></i> Viết câu</div>
                <h3 class="custom-ex-title" style="margin-top: 4px;">${block.title}</h3>
                <p class="custom-ex-instruction">${block.instruction}</p>
            </div>
        </div>
        <div class="construction-items-list">
            ${itemsHtml}
        </div>
        <div class="custom-exercise-actions" style="margin-top:1.5rem;">
            <button class="btn-reveal-answer" id="btnRevealAll">
                <i data-lucide="eye" style="width:16px;height:16px"></i>
                Xem tất cả đáp án
            </button>
            <button class="btn-mark-done ${completedItems.includes(block.id) ? 'done' : ''}" id="btnMarkConstDone">
                <i data-lucide="${completedItems.includes(block.id) ? 'check-circle-2' : 'circle'}" style="width:16px;height:16px"></i>
                ${completedItems.includes(block.id) ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
            </button>
        </div>
    `;

    practicePanel.appendChild(view);

    // Back button
    view.querySelector("#customBackBtn").addEventListener("click", () => {
        view.remove();
        exerciseSelectionContainer.classList.remove("hidden");
        updateLessonHeaderVisibility();
    });

    // Per-item check buttons
    view.querySelectorAll(".btn-check-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-idx"));
            const feedback = document.getElementById(`cfeedback_${idx}`);
            if (feedback) {
                feedback.classList.remove("hidden");
                feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });
    });

    // Reveal all answers
    view.querySelector("#btnRevealAll").addEventListener("click", () => {
        view.querySelectorAll(".construction-feedback").forEach(f => f.classList.remove("hidden"));
    });

    // Mark done
    const markBtn = view.querySelector("#btnMarkConstDone");
    markBtn.addEventListener("click", () => {
        markItemComplete(block.id);
        markBtn.classList.add("done");
        markBtn.innerHTML = `<i data-lucide="check-circle-2" style="width:16px;height:16px"></i> Đã hoàn thành`;
        if (typeof lucide !== "undefined") lucide.createIcons();
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
    updateLessonHeaderVisibility();
}
function startBlockQuiz(block, sub) {
    activeExerciseBlock = block;
    activeQuizQuestions = block.questions || [];
    currentQuestionIndex = 0;
    quizScore = 0;
    userAnswers = [];
    
    const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
    const quizPanel = document.getElementById("quizPanel");
    
    exerciseSelectionContainer.classList.add("hidden");
    quizPanel.classList.remove("hidden");
    
    // Set instruction text in the UI
    let instructionBox = document.getElementById("quizInstructionBox");
    if (!instructionBox) {
        instructionBox = document.createElement("div");
        instructionBox.id = "quizInstructionBox";
        instructionBox.className = "quiz-instruction-box";
        
        const qContainer = document.querySelector(".question-container");
        qContainer.parentNode.insertBefore(instructionBox, qContainer);
    }
    
    instructionBox.innerHTML = `
        <i data-lucide="help-circle" class="quiz-instruction-icon" style="width:16px;height:16px"></i>
        <span><strong>Yêu cầu bài tập:</strong> ${block.instruction}</span>
    `;
    instructionBox.classList.remove("hidden");
    
    // Configure toolbar title dynamically
    const quizActiveTitle = document.getElementById("quizActiveTitle");
    if (quizActiveTitle && block) {
        quizActiveTitle.textContent = block.title;
    }
    
    // Ensure backBtn is visible
    const backBtn = document.getElementById("quizBackBtn");
    if (backBtn) backBtn.classList.remove("hidden");
    
    totalQuestionsNum.textContent = activeQuizQuestions.length;
    
    // Hide progress and question container in case we were on the end screen
    quizEndScreen.classList.add("hidden");
    document.querySelector(".quiz-panel .quiz-progress").classList.remove("hidden");
    document.querySelector(".quiz-panel .question-container").classList.remove("hidden");
    
    // Render navigation map grid
    renderQuestionNavigationMap();
    
    loadQuestion();
    updateLessonHeaderVisibility();
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}
function loadQuestion() {
    if (currentQuestionIndex >= activeQuizQuestions.length) {
        showQuizEnd();
        return;
    }
    
    const q = activeQuizQuestions[currentQuestionIndex];
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    const progressPercent = ((currentQuestionIndex + 1) / activeQuizQuestions.length) * 100;
    quizProgressFill.style.width = `${progressPercent}%`;
    
    questionText.textContent = q.question;
    quizOptions.innerHTML = "";
    
    // Hide feedback panel
    quizFeedback.className = "quiz-feedback hidden";
    btnNextQuestion.classList.add("hidden");
    
    // Configure flag question button state
    const flagBtn = document.getElementById("btnFlagQuestion");
    if (flagBtn) {
        const key = `${currentActiveTopic ? currentActiveTopic.title : 'default'}_${activeExerciseBlock ? activeExerciseBlock.id : 'default'}_q${currentQuestionIndex}`;
        if (flaggedQuestions.has(key)) {
            flagBtn.classList.add("flagged");
        } else {
            flagBtn.classList.remove("flagged");
        }
    }
    
    // Check if this question was already answered (for reviews/map jumping)
    const savedAns = userAnswers[currentQuestionIndex];
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
            <span>${opt}</span>
        `;
        
        // If already answered, apply disabled and correct/incorrect classes immediately
        if (savedAns !== undefined) {
            btn.disabled = true;
            if (idx === savedAns.selected) {
                btn.classList.add(savedAns.isCorrect ? "correct" : "incorrect");
            }
            if (idx === savedAns.correctAns) {
                btn.classList.add("correct");
            }
        } else {
            btn.addEventListener("click", () => selectOption(idx, btn));
        }
        
        quizOptions.appendChild(btn);
    });
    
    // If already answered, show the explanation block immediately
    if (savedAns !== undefined) {
        quizFeedback.className = savedAns.isCorrect ? "quiz-feedback correct-state" : "quiz-feedback incorrect-state";
        feedbackText.textContent = savedAns.isCorrect ? "Chính xác! Bạn trả lời rất tốt." : "Chưa chính xác!";
        feedbackExplanation.textContent = savedAns.explanation;
        btnNextQuestion.classList.remove("hidden");
    }
    
    // Render navigation map active highlight
    renderQuestionNavigationMap();
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function selectOption(selectedIdx, selectedBtn) {
    const q = activeQuizQuestions[currentQuestionIndex];
    
    // Disable all options buttons to prevent re-click
    const allOptionsBtns = quizOptions.querySelectorAll(".option-btn");
    allOptionsBtns.forEach(btn => btn.disabled = true);
    
    const isCorrect = selectedIdx === q.answer;
    
    // Save stats locally
    totalQuestionsSolved++;
    if (isCorrect) {
        totalCorrectAnswers++;
        quizScore++;
        selectedBtn.classList.add("correct");
        quizFeedback.className = "quiz-feedback correct-state";
        feedbackText.textContent = "Chính xác! Bạn trả lời rất tốt.";
    } else {
        selectedBtn.classList.add("incorrect");
        // Highlight correct option too
        allOptionsBtns[q.answer].classList.add("correct");
        quizFeedback.className = "quiz-feedback incorrect-state";
        feedbackText.textContent = "Chưa chính xác!";
    }
    
    // Save user answers mapping
    userAnswers[currentQuestionIndex] = {
        selected: selectedIdx,
        isCorrect: isCorrect,
        correctAns: q.answer,
        options: q.options,
        questionText: q.question,
        explanation: q.explanation
    };
    
    feedbackExplanation.textContent = q.explanation;
    
    // Persist stats in localstorage
    localStorage.setItem("totalQuestionsSolved", totalQuestionsSolved);
    localStorage.setItem("totalCorrectAnswers", totalCorrectAnswers);
    calculateProgress();
    
    // Update navigation map cells
    renderQuestionNavigationMap();
    
    currentQuestionIndex++;
    btnNextQuestion.classList.remove("hidden");
}

function showQuizEnd() {
    document.querySelector(".quiz-panel .quiz-progress").classList.add("hidden");
    document.querySelector(".quiz-panel .question-container").classList.add("hidden");
    btnNextQuestion.classList.add("hidden");
    quizFeedback.classList.add("hidden");
    
    // Hide instruction box and back button
    const instructionBox = document.getElementById("quizInstructionBox");
    if (instructionBox) instructionBox.classList.add("hidden");
    const backBtn = document.getElementById("quizBackBtn");
    if (backBtn) backBtn.classList.add("hidden");
    
    // Hide navigation map grid in quiz end
    const navMap = document.getElementById("quizNavigationMap");
    if (navMap) navMap.classList.add("hidden");
    
    quizEndScreen.classList.remove("hidden");
    
    endQuizScore.textContent = `${quizScore} / ${activeQuizQuestions.length}`;
    const acc = activeQuizQuestions.length > 0 ? Math.round((quizScore / activeQuizQuestions.length) * 100) : 0;
    endQuizAccuracy.textContent = `${acc}%`;
    
    // Conic progress ring
    const progressRing = document.getElementById("quizCircularProgress");
    const progressVal = document.getElementById("quizProgressValue");
    if (progressRing) {
        progressRing.style.background = `conic-gradient(var(--accent-purple) ${acc * 3.6}deg, var(--bg-tertiary) 0deg)`;
    }
    if (progressVal) {
        progressVal.textContent = `${acc}%`;
    }
    
    // Render detailed review items list
    const reviewList = document.getElementById("quizReviewList");
    if (reviewList) {
        reviewList.innerHTML = "";
        activeQuizQuestions.forEach((q, idx) => {
            const ans = userAnswers[idx];
            const isFlagged = flaggedQuestions.has(`${currentActiveTopic ? currentActiveTopic.title : 'default'}_${activeExerciseBlock ? activeExerciseBlock.id : 'default'}_q${idx}`);
            
            const item = document.createElement("div");
            item.className = "review-item";
            
            let statusText = "Chưa làm";
            let badgeClass = "incorrect";
            
            if (ans !== undefined) {
                statusText = ans.isCorrect ? "Đúng" : "Sai";
                badgeClass = ans.isCorrect ? "correct" : "incorrect";
            } else if (isFlagged) {
                statusText = "Đã đánh dấu";
                badgeClass = "flagged";
            }
            
            const userSelectedText = ans !== undefined ? ans.options[ans.selected] : "Chưa chọn";
            const correctSelectedText = ans !== undefined ? ans.options[ans.correctAns] : q.options[q.answer];
            
            item.innerHTML = `
                <div class="review-item-header">
                    <span class="review-item-title">${q.question}</span>
                    <span class="review-badge ${badgeClass}">${statusText}</span>
                </div>
                <div class="review-item-body">
                    <div class="review-user-ans">Lựa chọn của bạn: <strong style="color: ${ans && ans.isCorrect ? 'var(--accent-emerald)' : 'var(--accent-rose)'}">${userSelectedText}</strong></div>
                    <div class="review-correct-ans">Đáp án đúng: <strong>${correctSelectedText}</strong></div>
                    <div class="review-explain"><strong>Giải thích:</strong> ${ans !== undefined ? ans.explanation : q.explanation}</div>
                </div>
            `;
            
            item.addEventListener("click", (e) => {
                e.stopPropagation();
                item.classList.toggle("open");
            });
            
            reviewList.appendChild(item);
        });
    }
    
    // Give bonus XP
    const xpPoints = quizScore * 30;
    document.getElementById("endQuizPoints").textContent = `+${xpPoints} XP`;
    
    // Show/hide return button
    const returnBtn = document.getElementById("btnReturnToSelection");
    if (returnBtn) {
        if (activeExerciseBlock) {
            returnBtn.classList.remove("hidden");
        } else {
            returnBtn.classList.add("hidden");
        }
    }
    
    if (activeExerciseBlock) {
        markItemComplete(activeExerciseBlock.id);
        
        // If all blocks are completed, mark the exercise subsection itself complete
        const activeSub = getActiveExerciseSub();
        if (activeSub && activeSub.blocks) {
            const allCompleted = activeSub.blocks.every(b => completedItems.includes(b.id));
            if (allCompleted) {
                markItemComplete(activeSub.id);
            }
        }
    } else {
        const currentSubId = getActiveExerciseId();
        if (currentSubId) {
            markItemComplete(currentSubId);
        }
    }
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function getActiveExerciseId() {
    for (const chapter of grammarData) {
        for (const topic of chapter.topics) {
            for (const sub of topic.subsections) {
                if (sub.type === "exercise" && sub.questions === activeQuizQuestions) {
                    return sub.id;
                }
            }
        }
    }
    return null;
}

function getActiveExerciseSub() {
    for (const chapter of grammarData) {
        for (const topic of chapter.topics) {
            for (const sub of topic.subsections) {
                if (sub.type === "exercise") {
                    if (sub.questions === activeQuizQuestions) return sub;
                    if (sub.blocks) {
                        const found = sub.blocks.some(b => b.questions === activeQuizQuestions);
                        if (found) return sub;
                    }
                }
            }
        }
    }
    return null;
}

function setupMockQuiz(sub) {
    // Generate a default quiz structure if current topic is a theory but student wants to practice
    const mockQuestions = [
        {
            question: `Luyện tập lý thuyết: ${sub.title}. Chọn câu trả lời đúng nhất.`,
            options: ["Lựa chọn A (Chính xác)", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
            answer: 0,
            explanation: `Giải thích chi tiết: Đây là phần tự kiểm tra bài học '${sub.title}' của bạn.`
        }
    ];
    
    activeQuizQuestions = mockQuestions;
    currentQuestionIndex = 0;
    quizScore = 0;
}

// --- Search functionality ---
function handleSearch(query) {
    if (!query.trim()) {
        searchResults.classList.remove("show");
        return;
    }
    
    const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const results = [];
    
    grammarData.forEach(chapter => {
        chapter.topics.forEach(topic => {
            // Check topic title match
            const normalizedTopic = topic.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (normalizedTopic.includes(normalizedQuery)) {
                results.push({
                    chapterName: chapter.num,
                    title: topic.title,
                    subId: topic.subsections[0].id
                });
            }
            
            topic.subsections.forEach(sub => {
                const normalizedSub = sub.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                if (normalizedSub.includes(normalizedQuery)) {
                    // Avoid duplicating topic
                    if (!results.some(r => r.subId === sub.id)) {
                        results.push({
                            chapterName: `${chapter.num} > ${topic.title.split(" (")[0]}`,
                            title: sub.title,
                            subId: sub.id
                        });
                    }
                }
            });
        });
    });
    
    renderSearchResults(results);
}

function renderSearchResults(results) {
    searchResults.innerHTML = "";
    if (results.length === 0) {
        searchResults.innerHTML = `<div class="search-no-results">Không tìm thấy chủ đề nào tương ứng.</div>`;
    } else {
        results.slice(0, 6).forEach(res => {
            const item = document.createElement("div");
            item.className = "search-result-item";
            item.innerHTML = `
                <span class="chapter-name">${res.chapterName}</span>
                <span class="topic-title">${res.title}</span>
            `;
            item.addEventListener("click", () => {
                openStudyDrawer(res.subId);
                searchResults.classList.remove("show");
                searchInput.value = "";
            });
            searchResults.appendChild(item);
        });
    }
    searchResults.classList.add("show");
}

// ==========================================
// 6. ATTACH EVENT LISTENERS
// ==========================================
function setupEventListeners() {
    // Theme Toggle
    themeToggle.addEventListener("click", toggleTheme);
    
    // Sidebar responsive toggle
    btnToggleSidebar.addEventListener("click", () => sidebar.classList.add("open"));
    btnCloseSidebar.addEventListener("click", () => sidebar.classList.remove("open"));
    
    // Search listener
    searchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    
    // Listen for search shortcut '/'
    document.addEventListener("keydown", (e) => {
        if (e.key === "/" && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
    });
    
    // Close search dropdown on click outside
    document.addEventListener("click", (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove("show");
        }
    });
    
    // Back button in quiz toolbar
    const quizBackBtn = document.getElementById("quizBackBtn");
    if (quizBackBtn) {
        quizBackBtn.addEventListener("click", () => {
            const selection = document.getElementById("exerciseSelectionContainer");
            const panel = document.getElementById("quizPanel");
            if (selection) selection.classList.remove("hidden");
            if (panel) panel.classList.add("hidden");
            activeExerciseBlock = null;
            updateLessonHeaderVisibility();
        });
    }
    
    // Flag question button click
    const btnFlagQuestion = document.getElementById("btnFlagQuestion");
    if (btnFlagQuestion) {
        btnFlagQuestion.addEventListener("click", () => {
            if (currentQuestionIndex < activeQuizQuestions.length) {
                const key = `${currentActiveTopic ? currentActiveTopic.title : 'default'}_${activeExerciseBlock ? activeExerciseBlock.id : 'default'}_q${currentQuestionIndex}`;
                if (flaggedQuestions.has(key)) {
                    flaggedQuestions.delete(key);
                    btnFlagQuestion.classList.remove("flagged");
                } else {
                    flaggedQuestions.add(key);
                    btnFlagQuestion.classList.add("flagged");
                }
                renderQuestionNavigationMap();
            }
        });
    }
    
    // Quiz navigation next question button
    btnNextQuestion.addEventListener("click", loadQuestion);
    
    // Quiz restart button
    btnRestartQuiz.addEventListener("click", () => {
        quizEndScreen.classList.add("hidden");
        document.querySelector(".quiz-panel .quiz-progress").classList.remove("hidden");
        document.querySelector(".quiz-panel .question-container").classList.remove("hidden");
        
        if (activeExerciseBlock) {
            const instructionBox = document.getElementById("quizInstructionBox");
            if (instructionBox) instructionBox.classList.remove("hidden");
            const backBtn = document.getElementById("quizBackBtn");
            if (backBtn) backBtn.classList.remove("hidden");
        }
        
        currentQuestionIndex = 0;
        quizScore = 0;
        userAnswers = [];
        loadQuestion();
    });
    
    // Return to selection button
    const returnBtn = document.getElementById("btnReturnToSelection");
    if (returnBtn) {
        returnBtn.addEventListener("click", () => {
            quizEndScreen.classList.add("hidden");
            const exerciseSelectionContainer = document.getElementById("exerciseSelectionContainer");
            const quizPanel = document.getElementById("quizPanel");
            
            exerciseSelectionContainer.classList.remove("hidden");
            quizPanel.classList.add("hidden");
            
            // Refresh list to show green checkmark if completed
            const activeSub = getActiveExerciseSub();
            if (activeSub) {
                renderExerciseSelection(activeSub);
            }
            updateLessonHeaderVisibility();
        });
    }
    
    // Keyboard Hotkeys Listener
    window.addEventListener("keydown", (e) => {
        // Only trigger when doing multiple choice quiz and quiz is active
        const quizPanel = document.getElementById("quizPanel");
        if (!quizPanel || quizPanel.classList.contains("hidden")) return;
        if (currentQuestionIndex >= activeQuizQuestions.length) return;
        
        // Don't trigger if user is typing in a text input (e.g. search input or sentence construction input)
        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
        
        const key = e.key.toUpperCase();
        
        // Handle A, B, C, D or 1, 2, 3, 4
        let selectedIdx = -1;
        if (key === 'A' || key === '1') selectedIdx = 0;
        else if (key === 'B' || key === '2') selectedIdx = 1;
        else if (key === 'C' || key === '3') selectedIdx = 2;
        else if (key === 'D' || key === '4') selectedIdx = 3;
        
        if (selectedIdx !== -1) {
            const allOptionsBtns = quizOptions.querySelectorAll(".option-btn");
            if (allOptionsBtns.length > selectedIdx && !allOptionsBtns[selectedIdx].disabled) {
                selectOption(selectedIdx, allOptionsBtns[selectedIdx]);
            }
        }
        
        // Handle Enter to go to next question
        if (e.key === 'Enter') {
            if (!btnNextQuestion.classList.contains("hidden")) {
                loadQuestion();
            }
        }
    });

    // Bulletproof Pin Header event delegation
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-pin-header");
        if (btn) {
            e.preventDefault();
            const view = btn.closest(".worksheet-container");
            if (view) {
                view.classList.toggle("pinned");
                btn.classList.toggle("pinned");
                
                const practicePanel = btn.closest(".practice-panel");
                if (practicePanel) {
                    practicePanel.classList.toggle("pinned-worksheet");
                }
            }
        }
    });
}

function renderQuestionNavigationMap() {
    const mapContainer = document.getElementById("quizNavigationMap");
    if (!mapContainer) return;
    
    // Clean and make sure it is visible
    mapContainer.classList.remove("hidden");
    mapContainer.innerHTML = "";
    
    activeQuizQuestions.forEach((q, idx) => {
        const cell = document.createElement("button");
        cell.className = "nav-map-cell";
        cell.textContent = idx + 1;
        
        // State styles
        if (idx === currentQuestionIndex) {
            cell.classList.add("active");
        }
        
        const key = `${currentActiveTopic ? currentActiveTopic.title : 'default'}_${activeExerciseBlock ? activeExerciseBlock.id : 'default'}_q${idx}`;
        if (flaggedQuestions.has(key)) {
            cell.classList.add("flagged");
        }
        
        const ans = userAnswers[idx];
        if (ans !== undefined) {
            cell.classList.add("answered");
            if (ans.isCorrect) {
                cell.classList.add("correct");
            } else {
                cell.classList.add("incorrect");
            }
        }
        
        cell.addEventListener("click", () => {
            currentQuestionIndex = idx;
            loadQuestion();
        });
        
        mapContainer.appendChild(cell);
    });
}
