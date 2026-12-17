import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, RotateCcw } from 'lucide-react';
import { Button, Input, Form } from '@/shared/ui';

export default function ProductSearch({ onSearch }) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');

  return (
    <Form onSubmit={() => onSearch(input.trim())}>
      <Input id="search" icon={Search} label={t('catalog.search')} type="search" value={input} placeholder={t('catalog.placeholder')} onChange={(event) => setInput(event.target.value)} />
      <Button type="submit" icon={Search}>{t('catalog.find')}</Button>
      <Button variant="secondary" icon={RotateCcw} onClick={() => {
        setInput('');
        onSearch('');
      }}>{t('catalog.reset')}</Button>
    </Form>
  );
}
