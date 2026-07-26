const components = {
    cpu: [
        { name: 'Intel Core i3-12100F', price: 8000 },
        { name: 'AMD Ryzen 5 5500', price: 9000 },
        { name: 'Intel Core i5-12400F', price: 14000 },
        { name: 'AMD Ryzen 5 7600', price: 19000 },
        { name: 'Intel Core i7-14700K', price: 35000 }
    ],
    gpu: [
        { name: 'Встроенная графика (без видеокарты)', price: 0 },
        { name: 'NVIDIA GeForce GT 1030', price: 7000 },
        { name: 'AMD Radeon RX 6600', price: 22000 },
        { name: 'NVIDIA GeForce RTX 4060', price: 32000 },
        { name: 'NVIDIA GeForce RTX 4070 SUPER', price: 60000 },
        { name: 'NVIDIA GeForce RTX 4090', price: 160000 }
    ],
    mb: [
        { name: 'ASRock H610M (LGA1700)', price: 7000 },
        { name: 'Gigabyte B550M (AM4)', price: 8500 },
        { name: 'MSI B760 (LGA1700)', price: 12000 },
        { name: 'ASUS TUF B650-PLUS (AM5)', price: 17000 }
    ],
    ram: [
        { name: '16 ГБ DDR4 (2x8 ГБ)', price: 5000 },
        { name: '32 ГБ DDR4 (2x16 ГБ)', price: 9000 },
        { name: '32 ГБ DDR5 (2x16 ГБ)', price: 13000 }
    ],
    storage: [
        { name: '512 ГБ SSD M.2', price: 4000 },
        { name: '1 ТБ SSD M.2', price: 7000 },
        { name: '2 ТБ SSD M.2', price: 13000 }
    ],
    psu: [
        { name: '500W (бюджетный)', price: 3500 },
        { name: '650W (надежный)', price: 5500 },
        { name: '750W (золотой сертификат)', price: 8000 },
        { name: '1000W (для мощных сборок)', price: 14000 }
    ],
    case: [
        { name: 'Корпус Midi-Tower (базовый)', price: 3000 },
        { name: 'Корпус с подсветкой и стеклом', price: 6000 },
        { name: 'Премиум корпус (шумопоглощение)', price: 10000 }
    ]
};

function populateSelect(selectId, options) {
    const select = document.getElementById(selectId);
    select.innerHTML = '<option value="0">— Выберите —</option>';
    options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.price;
        option.textContent = `${opt.name} — ${opt.price.toLocaleString()} ₽`;
        select.appendChild(option);
    });
}

function updateTotal() {
    let total = 0;
    const selectIds = ['cpu', 'gpu', 'mb', 'ram', 'storage', 'psu', 'case', 'assembly'];
    const selectedItems = []; // массив для хранения выбранных позиций

    selectIds.forEach(id => {
        const select = document.getElementById(id);
        if (select && select.value && select.value !== '0') {
            total += parseInt(select.value) || 0;
            // Сохраняем текстовое описание выбранной опции
            selectedItems.push(select.options[select.selectedIndex].textContent);
        }
    });

    document.getElementById('totalPrice').textContent = total.toLocaleString();
    const orderBtn = document.getElementById('orderBtn');

    if (total > 0 && selectedItems.length > 0) {
        orderBtn.classList.remove('disabled');
        
        // Формируем объект конфигурации и кодируем в JSON для URL
        const configData = {
            items: selectedItems,
            total: total
        };
        const jsonStr = JSON.stringify(configData);
        const encodedConfig = encodeURIComponent(jsonStr);
        
        // Ведём на страницу выбора мессенджера
        orderBtn.href = `order.html?config=${encodedConfig}`;
    } else {
        orderBtn.classList.add('disabled');
        orderBtn.href = '#';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    populateSelect('cpu', components.cpu);
    populateSelect('gpu', components.gpu);
    populateSelect('mb', components.mb);
    populateSelect('ram', components.ram);
    populateSelect('storage', components.storage);
    populateSelect('psu', components.psu);
    populateSelect('case', components.case);

    const allSelects = document.querySelectorAll('#configurator select');
    allSelects.forEach(select => select.addEventListener('change', updateTotal));
    updateTotal();
});