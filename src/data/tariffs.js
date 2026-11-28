// Тарифы AsiaBox.
// Вы можете изменять существующие тарифы и добавлять новые объекты в массив `tariffs`.
// Поля объекта: id, name, pricePerKg, minWeight, conditions, description.

export const tariffsFallbackMessage = 'Актуальные тарифы уточняйте у наших менеджеров.';

export const tariffs = [
  {
    id: 'small-parcels',
    name: 'Мелкие посылки',
    pricePerKg: '3 $ за 1 кг',
    minWeight: '',
    conditions: '',
    description: 'На мелкие посылки.'
  }
];
