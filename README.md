# Buy-In Component

## Установка и запуск

```bash
npm install
npm start
```

## Структура проекта

```
src/
  components/
    BuyInDialog/          # Главный компонент диалога
      ui/                 # UI компоненты специфичные для BuyInDialog
        BuyInHeader/
        BuyInContent/
        BuyInFooter/
        AmountField/
        TablesField/
        MoneyTypeRadioGroup/
        BalanceInfo/
        GameInfo/
        ChargeAmount/
    Dialog/               # Переиспользуемый компонент диалога
    Button/               # Переиспользуемый компонент кнопки
    RadioButton/          # Переиспользуемый компонент радиокнопки
    InfoRow/              # Переиспользуемый компонент строки информации
  styles/
    rc-slider-overrides.scss # Переопределение стилей слайдера
  assets/                 # Иконки и изображения
  App.jsx
  main.jsx
```
