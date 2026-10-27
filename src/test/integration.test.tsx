import { useState, useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ThemeProvider, useTheme } from '../theme';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Checkbox } from '../components/Checkbox';
import { Switch } from '../components/Switch';
import { Alert } from '../components/Alert';
import { Modal } from '../components/Modal';
import { Select } from '../components/Select';
import { Tabs } from '../components/Tabs';
import { TabItem } from '../components/Tabs/types';

// Сквозной интерфейс настроек профиля и доступности
const ProfileSettingsDialog: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [role, setRole] = useState('developer');
  const [twoFactor, setTwoFactor] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const { theme, setTheme, isHighContrast } = useTheme();
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (!name.trim()) {
      setNameError('Имя обязательно для заполнения');
      nameInputRef.current?.focus();
      return;
    }

    setNameError(undefined);
    setSavedSuccess(true);
    setIsModalOpen(false);
  };

  const tabs: TabItem[] = [
    {
      id: 'personal',
      label: 'Личные данные',
      content: (
        <div className="space-y-4 pt-2">
          <Input
            ref={nameInputRef}
            label="Ваше имя"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError(undefined);
            }}
            error={nameError}
            isRequired
            placeholder="Иван Иванов"
          />

          <Select
            label="Специализация"
            value={role}
            onChange={setRole}
            options={[
              { value: 'developer', label: 'Разработчик ПО' },
              { value: 'designer', label: 'UI/UX Дизайнер' },
              { value: 'manager', label: 'Менеджер проектов' },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'security-a11y',
      label: 'Безопасность и Тема',
      content: (
        <div className="space-y-4 pt-2">
          <Checkbox
            label="Двухфакторная защита"
            description="Запрашивать подтверждение через SMS"
            checked={twoFactor}
            onChange={(e) => setTwoFactor(e.target.checked)}
          />

          <Switch
            label="Режим повышенного контраста"
            description="Стандарт WCAG AAA (7:1)"
            checked={isHighContrast}
            onCheckedChange={(checked) => setTheme(checked ? 'high-contrast' : 'light')}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Button
        ref={triggerButtonRef}
        onClick={() => {
          setSavedSuccess(false);
          setIsModalOpen(true);
        }}
      >
        Настройки аккаунта
      </Button>

      {savedSuccess && (
        <div className="mt-4">
          <Alert status="success" title="Успех">
            Настройки профиля для {name} ({role}) успешно обновлены.
          </Alert>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Параметры профиля"
        description="Настройте персональные данные и параметры доступности интерфейса."
        finalFocusRef={triggerButtonRef}
        initialFocusRef={nameInputRef}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Отмена
            </Button>
            <Button onClick={handleSave}>Сохранить</Button>
          </>
        }
      >
        <Tabs items={tabs} variant="pills" />
      </Modal>
    </div>
  );
};

describe('Интеграционное тестирование компонентов в связке (Integration Suite)', () => {
  it('проходит сквозной пользовательский сценарий: открытие модалки, валидация полей, навигация по вкладкам, выбор темы и сохранение', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultTheme="light">
        <ProfileSettingsDialog />
      </ThemeProvider>
    );

    const openTrigger = screen.getByRole('button', { name: 'Настройки аккаунта' });
    expect(openTrigger).toBeInTheDocument();

    // 1. Открываем модальное окно кликом по кнопке-триггеру
    await user.click(openTrigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    // Ждем установки начального фокуса на поле ввода
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    const nameInput = screen.getByLabelText(/Ваше имя/i);
    expect(nameInput).toHaveFocus();

    // 2. Проверяем валидацию: пробуем сохранить с пустым именем
    const saveButton = screen.getByRole('button', { name: 'Сохранить' });
    await user.click(saveButton);

    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toHaveTextContent('Имя обязательно для заполнения');
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(dialog).toBeInTheDocument(); // Модалка не закрылась

    // 3. Заполняем имя валидными данными
    await user.type(nameInput, 'Алексей Петров');
    expect(nameInput).toHaveValue('Алексей Петров');

    // 4. Переключаем специализацию через кастомный Select (WAI-ARIA Listbox)
    const roleCombobox = screen.getByRole('combobox', { name: /Специализация/i });
    await user.click(roleCombobox);
    expect(roleCombobox).toHaveAttribute('aria-expanded', 'true');

    const designerOption = screen.getByRole('option', { name: 'UI/UX Дизайнер' });
    await user.click(designerOption);
    expect(roleCombobox).toHaveTextContent('UI/UX Дизайнер');

    // 5. Переходим на вторую вкладку через Roving Tabindex
    const personalTab = screen.getByRole('tab', { name: 'Личные данные' });
    await user.click(personalTab);

    // Клавиша ArrowRight переводит фокус и активирует вкладку "Безопасность и Тема"
    await user.keyboard('{ArrowRight}');
    const securityTab = screen.getByRole('tab', { name: 'Безопасность и Тема' });
    expect(securityTab).toHaveAttribute('aria-selected', 'true');

    // 6. Включаем чекбокс двухфакторной защиты клавишей Space
    const twoFactorCheckbox = screen.getByRole('checkbox', { name: /Двухфакторная защита/i });
    expect(twoFactorCheckbox).not.toBeChecked();

    await user.click(twoFactorCheckbox);
    expect(twoFactorCheckbox).toBeChecked();

    // 7. Включаем тумблер высокой контрастности (Switch)
    const contrastSwitch = screen.getByRole('switch', { name: /Режим повышенного контраста/i });
    expect(contrastSwitch).toHaveAttribute('aria-checked', 'false');

    await user.click(contrastSwitch);
    expect(contrastSwitch).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');

    // 8. Сохраняем форму
    await user.click(saveButton);

    // Модальное окно закрылось
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // 9. Проверяем отображение успешного уведомления Alert
    const statusAlert = screen.getByRole('status');
    expect(statusAlert).toHaveTextContent(/Алексей Петров/i);
    expect(statusAlert).toHaveTextContent(/designer/i);

    // 10. Проверяем возврат фокуса на исходный элемент-триггер
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(openTrigger).toHaveFocus();
  });
});
