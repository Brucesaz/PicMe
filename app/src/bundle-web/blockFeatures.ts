/* eslint-disable */
import BlockLayout from '@metafox/layout/blockFeatures/blockLayout';
import ExtraListProps from '@metafox/layout/blockFeatures/blockProps.extraListProps';
import HeaderActions from '@metafox/layout/blockFeatures/blockProps.headerActions';
import DataSource from '@metafox/layout/blockFeatures/dataSource';
import EditBlockLayout from '@metafox/layout/blockFeatures/editBlockLayout';
import EditNoContentLayout from '@metafox/layout/blockFeatures/editNoContentLayout';
import EmptyPageProps from '@metafox/layout/blockFeatures/emptyPage';
import GridLayout from '@metafox/layout/blockFeatures/gridLayout';
import GridProps from '@metafox/layout/blockFeatures/gridProps';
import ItemLayout from '@metafox/layout/blockFeatures/itemLayout';
import ItemProps from '@metafox/layout/blockFeatures/itemProps';
import ItemView from '@metafox/layout/blockFeatures/itemView';
import Order from '@metafox/layout/blockFeatures/order';
import PagingProps from '@metafox/layout/blockFeatures/pagingProps';
import Title from '@metafox/layout/blockFeatures/title'; 

// export 
export const blockFeatures = {
  "blockLayout": BlockLayout,
  "extraListProps": ExtraListProps,
  "headerActions": HeaderActions,
  "dataSource": DataSource,
  "editBlockLayout": EditBlockLayout,
  "editNoContentLayout": EditNoContentLayout,
  "emptyPageProps": EmptyPageProps,
  "gridLayout": GridLayout,
  "gridProps": GridProps,
  "itemLayout": ItemLayout,
  "itemProps": ItemProps,
  "itemView": ItemView,
  "order": Order,
  "pagingProps": PagingProps,
  "title": Title
};
// inject to config
export default blockFeatures;

