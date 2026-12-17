import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Search, RotateCcw } from 'lucide-react';
import { Button, Input, Form } from '@/shared/ui';
import { useGeocoder } from '../model/useGeocoder.js';

export default function AddressSearch() {
  const { t, i18n } = useTranslation();
  const [address, setAddress] = useState('');
  const [invalid, setInvalid] = useState(false);
  const { status, search, reset } = useGeocoder(i18n.language);

  const error = invalid ? t('map.emptyInput') :
    status === 'empty' ? t('map.notFound') :
    status === 'error' ? t('map.geocodeError') :
    status === 'noKey' ? t('map.keyRequired') : '';

  function submit() {
    if (!address.trim()) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    search(address.trim());
  }

  return (
    <Form onSubmit={submit}>
      <Input
        id="address"
        icon={MapPin}
        label={t('map.address')}
        placeholder={t('map.addressPlaceholder')}
        value={address}
        error={error}
        onChange={(event) => {
          setAddress(event.target.value);
          setInvalid(false);
        }}
      />
      <Button type="submit" icon={Search} loading={status === 'loading'}>{t('map.search')}</Button>
      <Button icon={RotateCcw} variant="secondary" onClick={() => {
        setAddress('');
        setInvalid(false);
        reset();
      }}>{t('catalog.reset')}</Button>
    </Form>
  );
}
