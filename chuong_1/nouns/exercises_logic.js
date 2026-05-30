// ============================================================
// CHƯƠNG 1 - EXERCISES LOGIC (Tương tác bài tập)
// ============================================================
// File này chứa TOÀN BỘ logic tương tác, hiệu ứng cho bài tập Chương 1.
// Dữ liệu nội dung bài tập nằm trong exercises.js.
//
// CÁC HÀM:
//   ch1Logic.setupEx2(view, currentAnswers, inputs, chips)
//     → Kéo-thả / double-click cho Bài II (fill-blank)
//
// CÁCH SỬA:
//   - Sửa nội dung bài tập  → exercises.js
//   - Sửa tương tác/hiệu ứng → exercises_logic.js (file này)
// ============================================================

const ch1Logic = {

    /**
     * Bài II – Drag-and-Drop + Double-click fill blank
     * @param {HTMLElement} view         - Container worksheet đang render
     * @param {Object}      currentAnswers - Object lưu đáp án hiện tại {qIdx: value}
     * @param {NodeList}    inputs       - Các ô input trống trong bài
     * @param {NodeList}    chips        - Các word-bank chip có thể kéo
     */
    setupEx2(view, currentAnswers, inputs, chips) {

        // --- CHIP: Kéo thả ---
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

            // --- CHIP: Double-click → tự điền vào ô trống đầu tiên ---
            chip.addEventListener("dblclick", () => {
                const val = chip.textContent.trim();
                const firstEmpty = Array.from(inputs).find(i => !i.value.trim());
                if (firstEmpty) {
                    firstEmpty.value = val;
                    const qIdx = firstEmpty.getAttribute("data-q-idx");
                    currentAnswers[qIdx] = val;
                    firstEmpty.dispatchEvent(new Event("input"));
                    ch1Logic._flashInput(firstEmpty);
                }
            });
        });

        // --- INPUT: Drop zone ---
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
                    input.dispatchEvent(new Event("input"));
                    ch1Logic._flashInput(input);
                }
            });
        });
    },

    // --- Helper: Hiệu ứng flash khi điền ---
    _flashInput(input) {
        input.classList.add("filled-flash");
        setTimeout(() => input.classList.remove("filled-flash"), 400);
    }

};
