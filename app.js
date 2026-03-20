const addBtn = document.getElementById('add-btn');
const notesContainer = document.getElementById('notes-container');

// 1. تحميل الملاحظات من المتصفح عند الفتح
const notes = JSON.parse(localStorage.getItem('notes')) || [];

function displayNotes() {
    notesContainer.innerHTML = '';
    notes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.className = 'bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl relative note-card group hover:border-blue-500 transition-all';
        noteDiv.innerHTML = `
            <button onclick="deleteNote(${index})" class="absolute top-2 left-2 text-red-500 opacity-0 delete-btn transition-opacity text-xl">🗑️</button>
            <textarea onchange="editNote(${index}, this.value)" class="bg-transparent w-full h-40 outline-none resize-none text-slate-300 leading-relaxed" placeholder="اكتب ملاحظتك هنا...">${note}</textarea>
            <div class="text-[10px] text-slate-500 mt-2 text-left italic">تم الحفظ تلقائياً</div>
        `;
        notesContainer.appendChild(noteDiv);
    });
}

// 2. إضافة ملاحظة جديدة
addBtn.addEventListener('click', () => {
    notes.unshift(""); // إضافة ملاحظة فارغة في البداية
    saveAndRefresh();
});

// 3. تعديل ملاحظة
window.editNote = (index, newValue) => {
    notes[index] = newValue;
    saveAndRefresh();
};

// 4. حذف ملاحظة
window.deleteNote = (index) => {
    if(confirm('هل أنت متأكد من حذف هذه الملاحظة؟')) {
        notes.splice(index, 1);
        saveAndRefresh();
    }
};

// 5. حفظ البيانات في LocalStorage
function saveAndRefresh() {
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes();
}

// البدء بالعرض
displayNotes();