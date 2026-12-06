import React from 'react';
import Link from 'next/link';

import { Button } from '~/components/ui/button';
import { GYMKHANA_WHATSAPP_URL } from '~/lib/data';

export const ActionBar = () => {
  return (
    <div className='flex flex-row items-center gap-2'>
      <Button variant='primary' asChild>
        <Link
          href={GYMKHANA_WHATSAPP_URL}
          target='_blank'
          rel='noopener noreferrer'
        >
          Host Event
        </Link>
      </Button>
    </div>
  );
};

export default ActionBar;
