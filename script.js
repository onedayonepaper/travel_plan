// 데이터 저장소
let items = [];
let currentCategory = 'all';

// 카테고리별 이모지 및 이름 매핑
const categoryMap = {
    documents: { emoji: '📄', name: '서류' },
    clothing: { emoji: '👕', name: '의류' },
    electronics: { emoji: '📱', name: '전자기기' },
    toiletries: { emoji: '🧴', name: '화장품/용품' },
    money: { emoji: '💰', name: '금융' },
    others: { emoji: '🎒', name: '기타' }
};

// 기본 준비물 목록
const defaultItems = [
    { text: '여권', category: 'documents', completed: false },
    { text: '비행기 티켓', category: 'documents', completed: false },
    { text: '호텔 예약 확인서', category: 'documents', completed: false },
    { text: '여행자 보험 증빙서류', category: 'documents', completed: false },
    { text: '면허증 (렌터카 이용 시)', category: 'documents', completed: false },
    { text: '여행 계획서', category: 'documents', completed: false },
    { text: '여름/겨울 옷 (계절에 맞게)', category: 'clothing', completed: false },
    { text: '속옷/양말', category: 'clothing', completed: false },
    { text: '잠옷', category: 'clothing', completed: false },
    { text: '신발 (편한 운동화)', category: 'clothing', completed: false },
    { text: '우산/우비', category: 'clothing', completed: false },
    { text: '스마트폰', category: 'electronics', completed: false },
    { text: '충전기/케이블', category: 'electronics', completed: false },
    { text: '보조배터리', category: 'electronics', completed: false },
    { text: '어댑터 (일본식 플러그)', category: 'electronics', completed: false },
    { text: '카메라', category: 'electronics', completed: false },
    { text: '이어폰/헤드폰', category: 'electronics', completed: false },
    { text: '면도기', category: 'toiletries', completed: false },
    { text: '칫솔/치약', category: 'toiletries', completed: false },
    { text: '샴푸/린스', category: 'toiletries', completed: false },
    { text: '화장품', category: 'toiletries', completed: false },
    { text: '선크림', category: 'toiletries', completed: false },
    { text: '수건', category: 'toiletries', completed: false },
    { text: '현금 (엔화)', category: 'money', completed: false },
    { text: '신용카드', category: 'money', completed: false },
    { text: '체크카드', category: 'money', completed: false },
    { text: '여행자 수표', category: 'money', completed: false },
    { text: '가방/캐리어', category: 'others', completed: false },
    { text: '여권 케이스', category: 'others', completed: false },
    { text: '돗자리/매트', category: 'others', completed: false },
    { text: '간단한 약 (진통제, 소화제 등)', category: 'others', completed: false },
    { text: '손소독제', category: 'others', completed: false },
    { text: '물티슈', category: 'others', completed: false },
    { text: '다이어리/메모장', category: 'others', completed: false }
];

// DOM 요소
const checklist = document.getElementById('checklist');
const newItemInput = document.getElementById('new-item-input');
const categorySelect = document.getElementById('category-select');
const addBtn = document.getElementById('add-btn');
const categoryBtns = document.querySelectorAll('.category-btn');
const clearCompletedBtn = document.getElementById('clear-completed');
const resetAllBtn = document.getElementById('reset-all');
const totalCountEl = document.getElementById('total-count');
const completedCountEl = document.getElementById('completed-count');
const progressPercentEl = document.getElementById('progress-percent');

// 초기화
function init() {
    loadItems();
    if (items.length === 0) {
        items = [...defaultItems];
        saveItems();
    }
    renderChecklist();
    updateStats();
    attachEventListeners();
}

// 이벤트 리스너 연결
function attachEventListeners() {
    addBtn.addEventListener('click', addItem);
    newItemInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addItem();
        }
    });

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderChecklist();
        });
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);
    resetAllBtn.addEventListener('click', resetAll);
}

// 항목 추가
function addItem() {
    const text = newItemInput.value.trim();
    if (text === '') {
        alert('준비물 항목을 입력해주세요.');
        return;
    }

    const category = categorySelect.value;
    const newItem = {
        id: Date.now(),
        text: text,
        category: category,
        completed: false
    };

    items.push(newItem);
    saveItems();
    renderChecklist();
    updateStats();
    newItemInput.value = '';
    newItemInput.focus();
}

// 항목 삭제
function deleteItem(id) {
    if (confirm('이 항목을 삭제하시겠습니까?')) {
        items = items.filter(item => item.id !== id);
        saveItems();
        renderChecklist();
        updateStats();
    }
}

// 항목 체크/언체크
function toggleItem(id) {
    const item = items.find(item => item.id === id);
    if (item) {
        item.completed = !item.completed;
        saveItems();
        renderChecklist();
        updateStats();
    }
}

// 완료된 항목 삭제
function clearCompleted() {
    if (confirm('완료된 모든 항목을 삭제하시겠습니까?')) {
        items = items.filter(item => !item.completed);
        saveItems();
        renderChecklist();
        updateStats();
    }
}

// 전체 초기화
function resetAll() {
    if (confirm('모든 항목을 초기화하고 기본 목록으로 되돌리시겠습니까?')) {
        items = [...defaultItems];
        saveItems();
        renderChecklist();
        updateStats();
    }
}

// 체크리스트 렌더링
function renderChecklist() {
    let filteredItems = items;

    // 카테고리 필터링
    if (currentCategory !== 'all') {
        filteredItems = items.filter(item => item.category === currentCategory);
    }

    if (filteredItems.length === 0) {
        checklist.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <div class="empty-state-text">준비물이 없습니다.<br>위에서 항목을 추가해보세요!</div>
            </div>
        `;
        return;
    }

    checklist.innerHTML = filteredItems.map(item => {
        const categoryInfo = categoryMap[item.category];
        return `
            <div class="checklist-item ${item.completed ? 'completed' : ''}">
                <input 
                    type="checkbox" 
                    class="item-checkbox" 
                    ${item.completed ? 'checked' : ''}
                    onchange="toggleItem(${item.id})"
                >
                <div class="item-content">
                    <span class="item-category">${categoryInfo.emoji} ${categoryInfo.name}</span>
                    <span class="item-text">${escapeHtml(item.text)}</span>
                </div>
                <button class="delete-btn" onclick="deleteItem(${item.id})">삭제</button>
            </div>
        `;
    }).join('');
}

// 통계 업데이트
function updateStats() {
    const total = items.length;
    const completed = items.filter(item => item.completed).length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    totalCountEl.textContent = total;
    completedCountEl.textContent = completed;
    progressPercentEl.textContent = `${progress}%`;
}

// 로컬 스토리지에 저장
function saveItems() {
    localStorage.setItem('japan-trip-items', JSON.stringify(items));
}

// 로컬 스토리지에서 불러오기
function loadItems() {
    const saved = localStorage.getItem('japan-trip-items');
    if (saved) {
        try {
            items = JSON.parse(saved);
            // 기본 ID가 없는 경우 ID 추가
            items = items.map((item, index) => ({
                ...item,
                id: item.id || Date.now() + index
            }));
        } catch (e) {
            console.error('저장된 데이터를 불러오는데 실패했습니다.', e);
            items = [];
        }
    }
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 전역 함수로 등록 (인라인 이벤트 핸들러용)
window.toggleItem = toggleItem;
window.deleteItem = deleteItem;

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', init);
