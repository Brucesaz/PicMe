
import $x2 from '@metafox/react-app/bundle-web/settings';
import $x3 from '@metafox/react-app/bundle-web/services';
import $x4 from '@metafox/react-app/bundle-web/routes';
import $x5 from '@metafox/react-app/bundle-web/message';
import $x6 from '@metafox/react-app/bundle-web/views';
import $x7 from '@metafox/react-app/bundle-web/produce';

const bundle = [$x2, $x3, $x4, $x5, $x6, $x7].reduce((acc, value) => {
  value(acc);

  return acc;
}, {});

export default bundle;

