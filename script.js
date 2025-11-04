// 데이터 저장소
let items = [];
let currentCategory = 'all';
let searchQuery = '';
let sortOrder = 'default';
let editingItemId = null;

// 카테고리별 이모지 및 이름 매핑
const categoryMap = {
    documents: { emoji: '📄', name: '서류' },
    clothing: { emoji: '👕', name: '의류' },
    electronics: { emoji: '📱', name: '전자기기' },
    toiletries: { emoji: '🧴', name: '화장품/용품' },
    money: { emoji: '💰', name: '금융' },
    others: { emoji: '🎒', name: '기타' }
};

// 우선순위 매핑
const priorityMap = {
    normal: { name: '보통', emoji: '' },
    high: { name: '중요', emoji: '⭐' },
    urgent: { name: '필수', emoji: '🔥' }
};

// 기본 준비물 목록
const defaultItems = [
    { text: '여권', category: 'documents', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '비행기 티켓', category: 'documents', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '호텔 예약 확인서', category: 'documents', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '여행자 보험 증빙서류', category: 'documents', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '면허증 (렌터카 이용 시)', category: 'documents', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '여행 계획서', category: 'documents', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '여름/겨울 옷 (계절에 맞게)', category: 'clothing', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '속옷/양말', category: 'clothing', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '잠옷', category: 'clothing', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '신발 (편한 운동화)', category: 'clothing', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '우산/우비', category: 'clothing', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '스마트폰', category: 'electronics', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '충전기/케이블', category: 'electronics', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '보조배터리', category: 'electronics', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '어댑터 (일본식 플러그)', category: 'electronics', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '카메라', category: 'electronics', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '이어폰/헤드폰', category: 'electronics', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '면도기', category: 'toiletries', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '칫솔/치약', category: 'toiletries', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '샴푸/린스', category: 'toiletries', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '화장품', category: 'toiletries', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '선크림', category: 'toiletries', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '수건', category: 'toiletries', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '현금 (엔화)', category: 'money', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '신용카드', category: 'money', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '체크카드', category: 'money', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '여행자 수표', category: 'money', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '가방/캐리어', category: 'others', completed: false, quantity: 1, priority: 'urgent', memo: '' },
    { text: '여권 케이스', category: 'others', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '돗자리/매트', category: 'others', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '간단한 약 (진통제, 소화제 등)', category: 'others', completed: false, quantity: 1, priority: 'high', memo: '' },
    { text: '손소독제', category: 'others', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '물티슈', category: 'others', completed: false, quantity: 1, priority: 'normal', memo: '' },
    { text: '다이어리/메모장', category: 'others', completed: false, quantity: 1, priority: 'normal', memo: '' }
];

// DOM 요소
const checklist = document.getElementById('checklist');
const newItemInput = document.getElementById('new-item-input');
const categorySelect = document.getElementById('category-select');
const quantityInput = document.getElementById('quantity-input');
const prioritySelect = document.getElementById('priority-select');
const addBtn = document.getElementById('add-btn');
const categoryBtns = document.querySelectorAll('.category-btn');
const clearCompletedBtn = document.getElementById('clear-completed');
const resetAllBtn = document.getElementById('reset-all');
const totalCountEl = document.getElementById('total-count');
const completedCountEl = document.getElementById('completed-count');
const progressPercentEl = document.getElementById('progress-percent');
const progressFillEl = document.getElementById('progress-fill');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const importFile = document.getElementById('import-file');
const printBtn = document.getElementById('print-btn');
const darkModeToggle = document.getElementById('dark-mode-toggle');
const editModal = document.getElementById('edit-modal');
const editItemText = document.getElementById('edit-item-text');
const editCategorySelect = document.getElementById('edit-category-select');
const editQuantityInput = document.getElementById('edit-quantity-input');
const editPrioritySelect = document.getElementById('edit-priority-select');
const editMemoInput = document.getElementById('edit-memo-input');
const saveEditBtn = document.getElementById('save-edit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const closeModal = document.querySelector('.close-modal');

// 초기화
function init() {
    loadItems();
    loadTheme();
    if (items.length === 0) {
        items = defaultItems.map(item => ({ ...item, id: Date.now() + Math.random() }));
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
    
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderChecklist();
    });

    sortSelect.addEventListener('change', (e) => {
        sortOrder = e.target.value;
        renderChecklist();
    });

    exportBtn.addEventListener('click', exportData);
    importBtn.addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', importData);
    printBtn.addEventListener('click', () => window.print());
    
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    saveEditBtn.addEventListener('click', saveEdit);
    cancelEditBtn.addEventListener('click', closeEditModal);
    closeModal.addEventListener('click', closeEditModal);
    
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// 항목 추가
function addItem() {
    const text = newItemInput.value.trim();
    if (text === '') {
        showNotification('준비물 항목을 입력해주세요.', 'error');
        return;
    }

    const category = categorySelect.value;
    const quantity = parseInt(quantityInput.value) || 1;
    const priority = prioritySelect.value;
    
    const newItem = {
        id: Date.now() + Math.random(),
        text: text,
        category: category,
        quantity: quantity,
        priority: priority,
        completed: false,
        memo: ''
    };

    items.push(newItem);
    saveItems();
    renderChecklist();
    updateStats();
    newItemInput.value = '';
    quantityInput.value = 1;
    prioritySelect.value = 'normal';
    newItemInput.focus();
    showNotification('항목이 추가되었습니다.', 'success');
}

// 항목 삭제
function deleteItem(id) {
    if (confirm('이 항목을 삭제하시겠습니까?')) {
        items = items.filter(item => item.id !== id);
        saveItems();
        renderChecklist();
        updateStats();
        showNotification('항목이 삭제되었습니다.', 'success');
    }
}

// 항목 편집
function editItem(id) {
    const item = items.find(item => item.id === id);
    if (!item) return;

    editingItemId = id;
    editItemText.value = item.text;
    editCategorySelect.value = item.category;
    editQuantityInput.value = item.quantity || 1;
    editPrioritySelect.value = item.priority || 'normal';
    editMemoInput.value = item.memo || '';
    editModal.classList.add('show');
}

// 편집 저장
function saveEdit() {
    if (!editingItemId) return;

    const text = editItemText.value.trim();
    if (text === '') {
        showNotification('항목명을 입력해주세요.', 'error');
        return;
    }

    const item = items.find(item => item.id === editingItemId);
    if (item) {
        item.text = text;
        item.category = editCategorySelect.value;
        item.quantity = parseInt(editQuantityInput.value) || 1;
        item.priority = editPrioritySelect.value;
        item.memo = editMemoInput.value.trim();
        
        saveItems();
        renderChecklist();
        updateStats();
        closeEditModal();
        showNotification('항목이 수정되었습니다.', 'success');
    }
}

// 편집 모달 닫기
function closeEditModal() {
    editModal.classList.remove('show');
    editingItemId = null;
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
    const completedCount = items.filter(item => item.completed).length;
    if (completedCount === 0) {
        showNotification('완료된 항목이 없습니다.', 'info');
        return;
    }
    
    if (confirm(`완료된 ${completedCount}개의 항목을 삭제하시겠습니까?`)) {
        items = items.filter(item => !item.completed);
        saveItems();
        renderChecklist();
        updateStats();
        showNotification('완료된 항목이 삭제되었습니다.', 'success');
    }
}

// 전체 초기화
function resetAll() {
    if (confirm('모든 항목을 초기화하고 기본 목록으로 되돌리시겠습니까?')) {
        items = defaultItems.map(item => ({ ...item, id: Date.now() + Math.random() }));
        saveItems();
        renderChecklist();
        updateStats();
        showNotification('기본 목록으로 초기화되었습니다.', 'success');
    }
}

// 검색 및 필터링
function filterAndSortItems() {
    let filteredItems = items;

    // 카테고리 필터링
    if (currentCategory !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentCategory);
    }

    // 검색 필터링
    if (searchQuery) {
        filteredItems = filteredItems.filter(item => 
            item.text.toLowerCase().includes(searchQuery) ||
            (item.memo && item.memo.toLowerCase().includes(searchQuery))
        );
    }

    // 정렬
    switch (sortOrder) {
        case 'category':
            filteredItems.sort((a, b) => {
                const catA = categoryMap[a.category].name;
                const catB = categoryMap[b.category].name;
                return catA.localeCompare(catB, 'ko');
            });
            break;
        case 'completed':
            filteredItems.sort((a, b) => {
                if (a.completed === b.completed) return 0;
                return a.completed ? 1 : -1;
            });
            break;
        case 'priority':
            const priorityOrder = { urgent: 0, high: 1, normal: 2 };
            filteredItems.sort((a, b) => {
                return priorityOrder[a.priority || 'normal'] - priorityOrder[b.priority || 'normal'];
            });
            break;
        case 'alphabetical':
            filteredItems.sort((a, b) => a.text.localeCompare(b.text, 'ko'));
            break;
        default:
            // 기본 순서 유지
            break;
    }

    return filteredItems;
}

// 체크리스트 렌더링
function renderChecklist() {
    const filteredItems = filterAndSortItems();

    if (filteredItems.length === 0) {
        checklist.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${searchQuery ? '🔍' : '📝'}</div>
                <div class="empty-state-text">
                    ${searchQuery ? '검색 결과가 없습니다.' : '준비물이 없습니다.<br>위에서 항목을 추가해보세요!'}
                </div>
            </div>
        `;
        return;
    }

    checklist.innerHTML = filteredItems.map(item => {
        const categoryInfo = categoryMap[item.category];
        const priorityInfo = priorityMap[item.priority || 'normal'];
        const quantity = item.quantity || 1;
        const priorityClass = item.priority === 'high' ? 'high' : item.priority === 'urgent' ? 'urgent' : '';
        
        return `
            <div class="checklist-item ${item.completed ? 'completed' : ''} ${item.priority ? 'priority-' + item.priority : ''}">
                <input 
                    type="checkbox" 
                    class="item-checkbox" 
                    ${item.completed ? 'checked' : ''}
                    onchange="toggleItem(${item.id})"
                >
                <div class="item-content">
                    <span class="item-category">${categoryInfo.emoji} ${categoryInfo.name}</span>
                    <span class="item-text">${escapeHtml(item.text)}</span>
                    ${quantity > 1 ? `<span class="item-quantity">×${quantity}</span>` : ''}
                    ${item.priority && item.priority !== 'normal' ? `<span class="item-priority ${priorityClass}">${priorityInfo.emoji} ${priorityInfo.name}</span>` : ''}
                    ${item.memo ? `<span class="item-memo">${escapeHtml(item.memo)}</span>` : ''}
                </div>
                <div class="item-actions">
                    <button class="edit-btn" onclick="editItem(${item.id})">수정</button>
                    <button class="delete-btn" onclick="deleteItem(${item.id})">삭제</button>
                </div>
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
    progressFillEl.style.width = `${progress}%`;
}

// 데이터 내보내기
function exportData() {
    const dataStr = JSON.stringify(items, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `일본여행-준비물-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('데이터가 내보내졌습니다.', 'success');
}

// 데이터 가져오기
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const importedItems = JSON.parse(e.target.result);
            if (Array.isArray(importedItems)) {
                if (confirm(`가져온 ${importedItems.length}개의 항목으로 교체하시겠습니까?`)) {
                    items = importedItems.map(item => ({
                        ...item,
                        id: item.id || Date.now() + Math.random()
                    }));
                    saveItems();
                    renderChecklist();
                    updateStats();
                    showNotification('데이터가 가져와졌습니다.', 'success');
                }
            } else {
                throw new Error('Invalid format');
            }
        } catch (error) {
            showNotification('파일 형식이 올바르지 않습니다.', 'error');
        }
    };
    reader.readAsText(file);
    importFile.value = '';
}

// 다크 모드 토글
function toggleDarkMode() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    darkModeToggle.textContent = isDark ? '🌙 다크모드' : '☀️ 라이트모드';
}

// 테마 로드
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    darkModeToggle.textContent = savedTheme === 'dark' ? '☀️ 라이트모드' : '🌙 다크모드';
}

// 알림 표시
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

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
            // 기본 필드가 없는 경우 추가
            items = items.map((item, index) => ({
                ...item,
                id: item.id || Date.now() + index,
                quantity: item.quantity || 1,
                priority: item.priority || 'normal',
                memo: item.memo || ''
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
window.editItem = editItem;

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', init);
