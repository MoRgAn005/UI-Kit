import { useTranslation } from 'react-i18next';
import { AddressSearch } from '@/features/address-search';
import { PickupMap } from '@/widgets/pickup-map';

export default function PickupPage() {
  const { t } = useTranslation();

  return (
    <>
      <h1>{t('map.title')}</h1>
      <p className="muted">{t('map.description')}</p>
      <AddressSearch />
      <PickupMap />
    </>
  );
}
