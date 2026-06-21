import { useState, type ChangeEvent } from 'react';
import './ColorConverter.css';

// проверяет, является ли строка валидным hex-цветом (#rrggbb)
function isValidHex(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

// конвертирует hex в rgb-строку вида "rgb(r, g, b)"
function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

// компонент конвертера hex → rgb
export default function ColorConverter() {
  const [value, setValue] = useState('');

  // определяем состояние только после ввода 7 символов
  const isComplete = value.length === 7;
  const isValid = isComplete && isValidHex(value);
  const isError = isComplete && !isValid;

  // цвет фона страницы — меняется только при валидном вводе
  const bgColor = isValid ? value : '';

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <div
      className="converter-page"
      style={bgColor ? { backgroundColor: bgColor } : {}}
    >
      <label className="converter-container">
        <input
          type="text"
          className="converter-input"
          placeholder="Введите код цвета..."
          value={value}
          maxLength={7}
          onChange={handleChange}
        />

        {/* результат: rgb-значение или сообщение об ошибке */}
        <span className={`converter-result${isError ? ' error' : ''}`}>
          {isValid && hexToRgb(value)}
          {isError && 'Ошибка!'}
        </span>
      </label>
    </div>
  );
}
