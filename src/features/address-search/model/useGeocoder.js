import { useEffect, useState } from 'react';
import { useLocationStore } from '@/entities/location';
import { YANDEX_GEOCODER_KEY } from '@/shared/config';
import { geocodeAddress } from '../api/geocoderApi.js';

export function useGeocoder(language) {
  const [request, setRequest] = useState(null);
  const [status, setStatus] = useState('idle');
  const setFoundAddress = useLocationStore((state) => state.setFoundAddress);
  const clearFoundAddress = useLocationStore((state) => state.clearFoundAddress);

  useEffect(() => {
    if (!request) return;

    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 12000);

    setStatus('loading');
    clearFoundAddress();

    async function findAddress() {
      try {
        const point = await geocodeAddress(request.address, language, controller.signal);
        if (!active) return;

        if (point) {
          setFoundAddress(point);
          setStatus('success');
        } else {
          setStatus('empty');
        }
      } catch {
        if (active) setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
    }

    findAddress();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [request, language, setFoundAddress, clearFoundAddress]);

  function search(address) {
    if (!YANDEX_GEOCODER_KEY) {
      setStatus('noKey');
      return;
    }
    setRequest({ address });
  }

  function reset() {
    setRequest(null);
    setStatus('idle');
    clearFoundAddress();
  }

  return { status, search, reset };
}
