
// THIS IS DEFAULT SERVICE FOR RUN TESTING.
// PLEASE DO NOT IMPORT INTO OTHER PLACE.

/* eslint-disable */
import loadable from '@loadable/component'; 

import UseLoggedIn from '@metafox/framework/hooks/useLoggedIn.mock';
import UseIntlMessages from '@metafox/intl/services/useIntlMessages.mock';
import CookieBackend from '@metafox/cookie/CookieBackend';
import PreferenceBackend from '@metafox/framework/userPreferences/UserPreferenceBackend';
import CopyToClipboard from '@metafox/framework/copyToClipboard';
import UseGetActionHeader from '@metafox/framework/hooks/useGetActionHeader';
import UseGetItem from '@metafox/framework/hooks/useGetItem';
import UseGetItems from '@metafox/framework/hooks/useGetItems';
import UseLimitFileSize from '@metafox/framework/hooks/useLimitFileSize';
import UsePrevious from '@metafox/framework/hooks/usePrevious';
import UseResourceMenu from '@metafox/framework/hooks/useResourceMenu';
import SelfLink from '@metafox/framework/normalizeLink';
import GetErrorMessage from '@metafox/framework/services/getErrorMessage';
import UseSmartDataGrid from '@metafox/framework/smart-data-grid/useSmartDataGrid';
import RootRouter from '@metafox/framework/app/RootRouter';
import BatchSelectProvider from '@metafox/framework/BatchSelectProvider';
import ErrorBoundary from '@metafox/framework/error/ErrorBoundary';
import EventCenter from '@metafox/framework/EventCenter';
import GlobalProvider from '@metafox/framework/GlobalProvider';
import UseActionControl from '@metafox/framework/hooks/useActionControl';
import UseAdmincpSiteLoading from '@metafox/framework/hooks/useAdmincpSiteLoading';
import UseAppMenu from '@metafox/framework/hooks/useAppMenu';
import UseBatchSelectContext from '@metafox/framework/hooks/useBatchSelectContext';
import UseCheckFileUpload from '@metafox/framework/hooks/useCheckFileUpload';
import UseGlobal from '@metafox/framework/hooks/useGlobal';
import UseIsMobile from '@metafox/framework/hooks/useIsMobile';
import UsePageMeta from '@metafox/framework/hooks/usePageMeta';
import UseSession from '@metafox/framework/hooks/useSession';
import UseSessionSummary from '@metafox/framework/hooks/useSessionSummary';
import UseSubject from '@metafox/framework/hooks/useSubject';
import RouteLoadingView from '@metafox/framework/route/RouteLoadingView';
import ScrollToTopOnMount from '@metafox/framework/route/ScrollToTopOnMount';
import CreateErrorPage from '@metafox/framework/services/createErrorPage';
import RecentSearch from '@metafox/framework/services/RecentSearch';
import UsePreference from '@metafox/framework/userPreferences/usePreference';
import UserPreferenceProvider from '@metafox/framework/userPreferences/UserPreferenceProvider';
import LocalStore from '@metafox/local-store/LocalStore';
import ToastBackend from '@metafox/toast/ToastBackend';
import Constants from '@metafox/constants/Constants';
import DialogBackend from '@metafox/dialog/DialogBackend';
import DialogContainer from '@metafox/dialog/DialogContainer';
import UseDialog from '@metafox/dialog/useDialog';
import FormRefs from '@metafox/form/services/FormRefs';
import IntlProvider from '@metafox/intl/IntlProvider';
import Moment from '@metafox/intl/moment';
import BlockLoading from '@metafox/ui/BlockLoadingComponent';
import CommentReaction from '@metafox/ui/CommentReaction/index';
import ItemActionMenu from '@metafox/ui/ItemActionMenu/ItemActionMenu';
import PageLoadingIndicator from '@metafox/ui/PageLoadingIndicator';
import UsePopover from '@metafox/ui/usePopover';
import JsxBackend from '@metafox/jsx/JsxBackend';
import ThemeProcessor from '@metafox/layout/ThemeProcessor';
import CreateContentParams from '@metafox/layout/createContentParams';
import CreatePageParams from '@metafox/layout/createPageParams';
import DraggingContainer from '@metafox/layout/DraggingContainer';
import UseCachedBlockEmpty from '@metafox/layout/hooks/useCachedBlockEmpty';
import UseLayoutPageSize from '@metafox/layout/hooks/useLayoutPageSize';
import IsInMasterLayout from '@metafox/layout/isInMasterLayout';
import IsInMasterPage from '@metafox/layout/isInMasterPage';
import LayoutBackend from '@metafox/layout/LayoutBackend';
import LayoutProvider from '@metafox/layout/LayoutProvider';
import LayoutScopeContainer from '@metafox/layout/LayoutScopeContainer';

const LayoutSection = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/layout/LayoutSection/LayoutSection'));
import MediaPlayingProvider from '@metafox/layout/MediaPlaying/Provider';
import UseMediaPlaying from '@metafox/layout/MediaPlaying/useMediaPlaying';
import PopoverBackend from '@metafox/layout/Popover/PopoverBackend';
import LayoutPreviewContainer from '@metafox/layout/Preview/PreviewContainer';
import ScrollProvider from '@metafox/layout/ScrollProvider';
import SiteDockContainer from '@metafox/layout/SiteDockContainer';
import SiteFixedDockContainer from '@metafox/layout/SiteFixedDockContainer';
import ThemeProvider from '@metafox/layout/ThemeProvider';
import ToggleGroupProvider from '@metafox/layout/ToggleGroup/Provider';
import UseToggleGroup from '@metafox/layout/ToggleGroup/useToggleGroup';
import UseContentParams from '@metafox/layout/useContentParams';
import UseLayout from '@metafox/layout/useLayout';
import UseLayoutProvider from '@metafox/layout/useLayoutProvider';
import UseMasterPageConfig from '@metafox/layout/useMasterPageConfig';
import UsePageBlocks from '@metafox/layout/usePageBlocks';
import UsePageParams from '@metafox/layout/usePageParams';
import UseScrollRef from '@metafox/layout/useScrollRef';
import UseSticky from '@metafox/layout/useSticky';
import UseTheme from '@metafox/layout/useTheme';
import UseWidthBreakpoint from '@metafox/layout/useWidthBreakpoint';
import Normalization from '@metafox/normalization/Normalization';
import InterpolateUrl from '@metafox/rest-client/interpolateUrl';
import ApiClient from '@metafox/rest-client/RestClient';
import UseFetchDetail from '@metafox/rest-client/useFetchDetail';
import UseFetchItems from '@metafox/rest-client/useFetchItems';
import RouteBackend from '@metafox/route/RouteBackend';
import CompactData from '@metafox/utils/compactData';
import CompactUrl from '@metafox/utils/compactUrl';
import RedirectTo from '@metafox/utils/goto';
import Slugify from '@metafox/utils/slugify';
import EchoBackend from '@metafox/echo/services/EchoBackend';
import UseInAppBar from '@metafox/core/blocks/AppBarBlock/Context/useInAppBar';
import ListView from '@metafox/core/blocks/ListView/ListViewService';
import InViewTrackingSponsor from '@metafox/core/components/InViewTrackingSponsor';
import ParserPreviewPhoto from '@metafox/core/components/ParserPreviewPhoto/ParserPreviewPhoto';
import ItemDetailInteraction from '@metafox/core/containers/ItemDetailInteraction';
import ItemDetailInteractionInModal from '@metafox/core/containers/ItemDetailInteractionInModal';
import ProfileHeaderAvatar from '@metafox/user/components/ProfileHeaderAvatar/ProfileHeaderAvatar';
import ProfileHeaderCover from '@metafox/user/components/ProfileHeaderCover/ProfileCoverPhoto';
import UserAvatarsGroup from '@metafox/user/components/UserAvatarsGroup';

const ReactionResult = loadable(() => import(/* webpackChunkName: "reaction" */ '@metafox/reaction/components/ReactionResult'));
import ReactionActButton from '@metafox/reaction/containers/ReactionActButton';
import UseReactions from '@metafox/reaction/hooks/useReactions';
import CommentActButton from '@metafox/comment/components/CommentActButton';
import CommentList from '@metafox/comment/components/CommentList/CommentList';
import SortCommentList from '@metafox/comment/components/CommentList/SortControl';
import HistoryEditedCommentButton from '@metafox/comment/components/HistoryEditedCommentButton';
import RemovePreviewActButton from '@metafox/comment/components/RemovePreviewActButton';
import ReplyActButton from '@metafox/comment/components/ReplyActButton';
import TotalComment from '@metafox/comment/components/TotalComment';
import CommentItemView from '@metafox/comment/containers/CommentItemView';
import ReplyItemView from '@metafox/comment/containers/ReplyItemView';
import UseSortComment from '@metafox/comment/hooks/useSortComment';
import ShareActButton from '@metafox/share/components/ShareActButton';
import ChatBackend from '@metafox/chat/services/ChatBackend';
import LinkTrackingSponsor from '@metafox/advertise/components/LinkTrackingSponsor'; 

// export 
export const mockServices = {
  "useLoggedIn": UseLoggedIn,
  "useIntlMessages": UseIntlMessages,
  "cookieBackend": CookieBackend,
  "preferenceBackend": PreferenceBackend,
  "copyToClipboard": CopyToClipboard,
  "useGetActionHeader": UseGetActionHeader,
  "useGetItem": UseGetItem,
  "useGetItems": UseGetItems,
  "useLimitFileSize": UseLimitFileSize,
  "usePrevious": UsePrevious,
  "useResourceMenu": UseResourceMenu,
  "selfLink": SelfLink,
  "getErrorMessage": GetErrorMessage,
  "useSmartDataGrid": UseSmartDataGrid,
  "RootRouter": RootRouter,
  "BatchSelectProvider": BatchSelectProvider,
  "ErrorBoundary": ErrorBoundary,
  "eventCenter": EventCenter,
  "GlobalProvider": GlobalProvider,
  "useActionControl": UseActionControl,
  "useAdmincpSiteLoading": UseAdmincpSiteLoading,
  "useAppMenu": UseAppMenu,
  "useBatchSelectContext": UseBatchSelectContext,
  "useCheckFileUpload": UseCheckFileUpload,
  "useGlobal": UseGlobal,
  "useIsMobile": UseIsMobile,
  "usePageMeta": UsePageMeta,
  "useSession": UseSession,
  "useSessionSummary": UseSessionSummary,
  "useSubject": UseSubject,
  "RouteLoadingView": RouteLoadingView,
  "ScrollToTopOnMount": ScrollToTopOnMount,
  "createErrorPage": CreateErrorPage,
  "recentSearch": RecentSearch,
  "usePreference": UsePreference,
  "UserPreferenceProvider": UserPreferenceProvider,
  "localStore": LocalStore,
  "toastBackend": ToastBackend,
  "constants": Constants,
  "dialogBackend": DialogBackend,
  "DialogContainer": DialogContainer,
  "useDialog": UseDialog,
  "formRefs": FormRefs,
  "IntlProvider": IntlProvider,
  "moment": Moment,
  "BlockLoading": BlockLoading,
  "CommentReaction": CommentReaction,
  "ItemActionMenu": ItemActionMenu,
  "PageLoadingIndicator": PageLoadingIndicator,
  "usePopover": UsePopover,
  "jsxBackend": JsxBackend,
  "themeProcessor": ThemeProcessor,
  "createContentParams": CreateContentParams,
  "createPageParams": CreatePageParams,
  "DraggingContainer": DraggingContainer,
  "useCachedBlockEmpty": UseCachedBlockEmpty,
  "useLayoutPageSize": UseLayoutPageSize,
  "isInMasterLayout": IsInMasterLayout,
  "isInMasterPage": IsInMasterPage,
  "layoutBackend": LayoutBackend,
  "LayoutProvider": LayoutProvider,
  "LayoutScopeContainer": LayoutScopeContainer,
  "LayoutSection": LayoutSection,
  "MediaPlayingProvider": MediaPlayingProvider,
  "useMediaPlaying": UseMediaPlaying,
  "popoverBackend": PopoverBackend,
  "LayoutPreviewContainer": LayoutPreviewContainer,
  "ScrollProvider": ScrollProvider,
  "SiteDockContainer": SiteDockContainer,
  "SiteFixedDockContainer": SiteFixedDockContainer,
  "ThemeProvider": ThemeProvider,
  "ToggleGroupProvider": ToggleGroupProvider,
  "useToggleGroup": UseToggleGroup,
  "useContentParams": UseContentParams,
  "useLayout": UseLayout,
  "useLayoutProvider": UseLayoutProvider,
  "useMasterPageConfig": UseMasterPageConfig,
  "usePageBlocks": UsePageBlocks,
  "usePageParams": UsePageParams,
  "useScrollRef": UseScrollRef,
  "useSticky": UseSticky,
  "useTheme": UseTheme,
  "useWidthBreakpoint": UseWidthBreakpoint,
  "normalization": Normalization,
  "interpolateUrl": InterpolateUrl,
  "apiClient": ApiClient,
  "useFetchDetail": UseFetchDetail,
  "useFetchItems": UseFetchItems,
  "routeBackend": RouteBackend,
  "compactData": CompactData,
  "compactUrl": CompactUrl,
  "redirectTo": RedirectTo,
  "slugify": Slugify,
  "echoBackend": EchoBackend,
  "useInAppBar": UseInAppBar,
  "ListView": ListView,
  "InViewTrackingSponsor": InViewTrackingSponsor,
  "ParserPreviewPhoto": ParserPreviewPhoto,
  "ItemDetailInteraction": ItemDetailInteraction,
  "ItemDetailInteractionInModal": ItemDetailInteractionInModal,
  "ProfileHeaderAvatar": ProfileHeaderAvatar,
  "ProfileHeaderCover": ProfileHeaderCover,
  "UserAvatarsGroup": UserAvatarsGroup,
  "ReactionResult": ReactionResult,
  "ReactionActButton": ReactionActButton,
  "useReactions": UseReactions,
  "CommentActButton": CommentActButton,
  "CommentList": CommentList,
  "SortCommentList": SortCommentList,
  "HistoryEditedCommentButton": HistoryEditedCommentButton,
  "RemovePreviewActButton": RemovePreviewActButton,
  "ReplyActButton": ReplyActButton,
  "TotalComment": TotalComment,
  "CommentItemView": CommentItemView,
  "ReplyItemView": ReplyItemView,
  "useSortComment": UseSortComment,
  "ShareActButton": ShareActButton,
  "chatBackend": ChatBackend,
  "LinkTrackingSponsor": LinkTrackingSponsor
};

// inject to config
export default mockServices

