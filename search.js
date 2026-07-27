/* search.js */
document.addEventListener('DOMContentLoaded', function() {
  
  // 1. Tender Table Search and Filter
  const tenderSearchInput = document.getElementById('tender-search');
  const tenderFilterCategory = document.getElementById('tender-filter-category');
  const tenderFilterStatus = document.getElementById('tender-filter-status');
  const tenderTableBody = document.querySelector('.tender-table tbody');

  function filterTenders() {
    if (!tenderTableBody) return;
    
    const searchQuery = tenderSearchInput ? tenderSearchInput.value.toLowerCase() : '';
    const selectedCategory = tenderFilterCategory ? tenderFilterCategory.value : 'all';
    const selectedStatus = tenderFilterStatus ? tenderFilterStatus.value : 'all';

    const rows = tenderTableBody.querySelectorAll('tr');
    
    rows.forEach(row => {
      const text = row.innerText.toLowerCase();
      const category = row.getAttribute('data-category');
      const status = row.getAttribute('data-status');

      const matchesSearch = text.includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || status === selectedStatus;

      if (matchesSearch && matchesCategory && matchesStatus) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  if (tenderSearchInput) tenderSearchInput.addEventListener('input', filterTenders);
  if (tenderFilterCategory) tenderFilterCategory.addEventListener('change', filterTenders);
  if (tenderFilterStatus) tenderFilterStatus.addEventListener('change', filterTenders);


  // 2. Downloads Document Search
  const downloadSearchInput = document.getElementById('download-search');
  const downloadCards = document.querySelectorAll('.download-card-wrapper');
  const downloadCategoryTabs = document.querySelectorAll('.download-category-tab');

  function filterDownloads() {
    if (!downloadSearchInput && downloadCategoryTabs.length === 0) return;
    
    const searchQuery = downloadSearchInput ? downloadSearchInput.value.toLowerCase() : '';
    let activeCategory = 'all';
    
    downloadCategoryTabs.forEach(tab => {
      if (tab.classList.contains('active')) {
        activeCategory = tab.getAttribute('data-category');
      }
    });

    downloadCards.forEach(card => {
      const title = card.querySelector('.download-card-title').innerText.toLowerCase();
      const desc = card.querySelector('.download-card-desc') ? card.querySelector('.download-card-desc').innerText.toLowerCase() : '';
      const category = card.getAttribute('data-category');

      const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);
      const matchesCategory = activeCategory === 'all' || category === activeCategory;

      if (matchesSearch && matchesCategory) {
        card.style.display = '';
        card.style.opacity = '1';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (downloadSearchInput) {
    downloadSearchInput.addEventListener('input', filterDownloads);
  }

  if (downloadCategoryTabs.length > 0) {
    downloadCategoryTabs.forEach(tab => {
      tab.addEventListener('click', function(e) {
        e.preventDefault();
        downloadCategoryTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        filterDownloads();
      });
    });
  }


  // 3. Recruitment Jobs Filter
  const jobCategoryFilter = document.getElementById('job-category-filter');
  const jobCards = document.querySelectorAll('.job-vacancy-card');

  if (jobCategoryFilter && jobCards.length > 0) {
    jobCategoryFilter.addEventListener('change', function() {
      const selectedCat = this.value;
      jobCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (selectedCat === 'all' || cat === selectedCat) {
          card.parentElement.style.display = '';
        } else {
          card.parentElement.style.display = 'none';
        }
      });
    });
  }
});
