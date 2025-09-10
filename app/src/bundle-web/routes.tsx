/* eslint-disable */
import loadable from '@loadable/component'; 


/* export routes */

const HomeContact = loadable(() => import(/* webpackChunkName: "home.contact" */ '@metafox/core/pages/ContactPage/ContactPage'));

const CoreError403 = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/core/pages/ErrorPage/Error403/Page'));

const CoreError404 = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/core/pages/ErrorPage/Error404/Page'));

const CoreError500 = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/core/pages/ErrorPage/Error500/Page'));

const CoreHome = loadable(() => import(/* webpackChunkName: "boot" */ '@metafox/core/pages/HomePage/HomePage'));

const UserBrowse = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/BrowseMember/Page'));

const UserCancelAccount = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/CancelAccount/CancelAccountPage'));

const NotificationSettingChannel = loadable(() => import(/* webpackChunkName: "pages.notification" */ '@metafox/user/pages/ChannelSetting/Page'));

const UserEditProfile = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/EditProfile/Page'));

const UserPassword = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/ForgotPassword/ForgotPassword'));

const UserHome = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/HomePage/Page'));

const UserLogin = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/LoginPage/LoginPage'));

const UserLogout = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/Logout/LogoutPage'));

const UserMfa = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/MultiFactorAuth/Page'));

const UserProfile = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/ProfilePage/ProfilePage'));

const UserRegister = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/RegisterPage/RegisterPage'));

const UserSearch = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/SearchUser/Page'));

const SettingsHome = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/Settings/Page'));

const UserUpdatePassword = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/user/pages/UpdatePassword/UpdatePassword'));

const UserVerification = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/Verification/Page'));

const UserVerifyAccount = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/user/pages/VerifyAccount/Page'));

const NotificationHome = loadable(() => import(/* webpackChunkName: "pages.notification" */ '@metafox/notification/pages/HomePage/Page'));

const StaticPage = loadable(() => import(/* webpackChunkName: "pages.static" */ '@metafox/static-page/pages/StaticPage/Page'));

const PollBrowse = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/BrowsePoll/Page'));

const PollEdit = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/EditPoll/Page'));

const PollHome = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/HomePage/Page'));

const PollMy = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/MyPoll/Page'));

const PollSearch = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/SearchPoll/Page'));

const PollView = loadable(() => import(/* webpackChunkName: "pages.poll" */ '@metafox/poll/pages/ViewPoll/Page'));

const PagesBrowse = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/BrowsePages/Page'));

const PagesClaims = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/ClaimPage/Page'));

const PageFeedDetail = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/DetailFeedHomePage/Page'));

const PagesEdit = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/EditPage/Page'));

const PagesHome = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/HomePage/Page'));

const PagesProfile = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/ProfilePage/Page'));

const PageSearch = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/SearchInPage/Page'));

const PagesSearch = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/SearchPages/Page'));

const PagesSettings = loadable(() => import(/* webpackChunkName: "pages.page" */ '@metafox/pages/pages/SettingsPage/Page'));

const PhotoAlbumBrowse = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/BrowseAlbum/Page'));

const PhotoBrowse = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/BrowsePhoto/Page'));

const PhotoAlbumEdit = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/EditAlbum/Page'));

const PhotoEdit = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/EditPhoto/Page'));

const PhotoHome = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/HomePage/Page'));

const PhotoMy = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/MyPhoto/Page'));

const PhotoAlbumSearch = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/SearchAlbum/Page'));

const PhotoSearch = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/SearchPhoto/Page'));

const PhotoAlbumView = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/ViewAlbum/Page'));

const PhotoView = loadable(() => import(/* webpackChunkName: "pages.photo" */ '@metafox/photo/pages/ViewPhoto/PhotoView'));

const SavedList = loadable(() => import(/* webpackChunkName: "pages.saved" */ '@metafox/saved/pages/Collections/Page'));

const SavedHome = loadable(() => import(/* webpackChunkName: "pages.saved" */ '@metafox/saved/pages/HomePage/Page'));

const SavedSearch = loadable(() => import(/* webpackChunkName: "pages.saved" */ '@metafox/saved/pages/SearchPage/Page'));

const CoreSearch = loadable(() => import(/* webpackChunkName: "pages.search" */ '@metafox/search/pages/Search/GlobalSearch'));

const GroupsAdd = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/AddGroup/Page'));

const GroupsBrowse = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/BrowseGroup/Page'));

const GroupFeedDetail = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/DetailFeedHomePage/Page'));

const GroupsGuestBrowse = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/GuestBrowseGroup/Page'));

const GroupsHome = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/HomePage/Page'));

const GroupsManage = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/ManagerGroup/Page'));

const GroupsManageMyContent = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/MyContent/Page'));

const GroupsMy = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/MyGroup/Page'));

const GroupProfile = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/ProfilePage/Page'));

const GroupsSearch = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/SearchGroup/Page'));

const GroupSearch = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/SearchInGroup/Page'));

const GroupsSetting = loadable(() => import(/* webpackChunkName: "pages.group" */ '@metafox/group/pages/SettingGroup/Page'));

const FriendsBirthday = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/FriendBirthday/Page'));

const FriendListDetail = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/FriendListDetail/Page'));

const FriendHome = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/HomePage/Page'));

const FriendIncomingRequests = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/IncomingRequest/Page'));

const FriendSearch = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/SearchFriend/Page'));

const FriendSendRequests = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/SendRequest/Page'));

const FriendWelcomeRequests = loadable(() => import(/* webpackChunkName: "pages.friend" */ '@metafox/friend/pages/WelcomeRequests/EmptyRequest'));

const ForumPostBrowse = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/BrowsePost/Page'));

const ForumThreadBrowse = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/BrowseThread/Page'));

const ForumThreadEdit = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/EditForumThread/Page'));

const ForumHome = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/HomePage/Page'));

const ForumSearch = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/SearchForum/Page'));

const ForumView = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/ViewForum/Page'));

const ForumThreadView = loadable(() => import(/* webpackChunkName: "pages.forum" */ '@metafox/forum/pages/ViewThread/Page'));

const EventAll = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/AllEvent/Page'));

const EventBrowse = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/BrowseEvent/Page'));

const EventFeedDetail = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/DetailFeed/Page'));

const EventEdit = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/EditEvent/Page'));

const EventFriend = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/FriendsEvent/Page'));

const EventHome = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/HomePage/Page'));

const EventHosted = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/HostedEvents/Page'));

const EventInvites = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/InviteEvent/Page'));

const EventPast = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/PastEvent/Page'));

const EventSearch = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/SearchEvent/Page'));

const EventSearchMap = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/event/pages/SearchEventOnMap/Page'));

const EventView = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/event/pages/ViewEvent/Page'));

const BlogBrowse = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/BrowseBlog/Page'));

const BlogEdit = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/EditBlog/Page'));

const BlogHome = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/HomePage/Page'));

const BlogMy = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/MyBlog/Page'));

const BlogSearch = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/SearchBlog/Page'));

const BlogView = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/ViewBlog/Page'));

const AnnouncementView = loadable(() => import(/* webpackChunkName: "pages.announcement" */ '@metafox/announcement/pages/ViewAnnouncement/Page'));

const FeedHashtag = loadable(() => import(/* webpackChunkName: "pages.event" */ '@metafox/feed/pages/HashtagPage/Page'));

const FeedManageHidden = loadable(() => import(/* webpackChunkName: "pages.feed" */ '@metafox/feed/pages/ManageHidden/Page'));

const FeedView = loadable(() => import(/* webpackChunkName: "pages.feed" */ '@metafox/feed/pages/ViewFeed/Page'));

const ActivityPointConversion_request = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/ConversionRequest/Page'));

const ActivityPointHistory = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/History/Page'));

const ActivityPointHome = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/HomePage/Page'));

const ActivityPointHow_to_earn = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/HowToEarn/Page'));

const ActivityPointPackages = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/Packages/Page'));

const ActivityPointTransactions_package = loadable(() => import(/* webpackChunkName: "pages.activitypoint" */ '@metafox/activity-point/pages/TransactionPackage/Page'));

const SubscriptionHome = loadable(() => import(/* webpackChunkName: "pages.subscription" */ '@metafox/subscription/pages/HomePage/Page'));

const SubscriptionPackage = loadable(() => import(/* webpackChunkName: "pages.subscription" */ '@metafox/subscription/pages/PackagePage/Page'));

const SubscriptionView = loadable(() => import(/* webpackChunkName: "pages.subscription" */ '@metafox/subscription/pages/ViewMySubscription/Page'));

const VideoBrowse = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/BrowseVideo/Page'));

const VideoEdit = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/EditVideo/Page'));

const VideoHome = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/HomePage/Page'));

const VideoMy = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/MyVideo/Page'));

const VideoSearch = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/SearchVideo/Page'));

const VideoShare = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/video/pages/ShareVideo/ShareVideoPage'));

const VideoView = loadable(() => import(/* webpackChunkName: "pages.video" */ '@metafox/video/pages/ViewVideo/VideoView'));

const MarketplaceInvoiceBought = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/BoughtInvoice/Page'));

const MarketplaceInvoiceMy = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/BrowseInvoice/Page'));

const MarketplaceBrowse = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/BrowseListing/Page'));

const MarketplaceEdit = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/EditListing/Page'));

const MarketplaceHome = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/HomePage/Page'));

const MarketplaceMy = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/MyListing/Page'));

const MarketplaceSearch = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/SearchListing/Page'));

const MarketplaceSearchMap = loadable(() => import(/* webpackChunkName: "routes" */ '@metafox/marketplace/pages/SearchMarketplaceOnMap/Page'));

const MarketplaceInvoiceSold = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/SoldInvoice/Page'));

const MarketplaceInvoiceView = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/ViewInvoice/Page'));

const MarketplaceView = loadable(() => import(/* webpackChunkName: "pages.marketplace" */ '@metafox/marketplace/pages/ViewListing/Page'));

const QuizBrowse = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/BrowseQuiz/Page'));

const QuizEdit = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/EditQuiz/Page'));

const QuizHome = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/HomePage/Page'));

const QuizMy = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/MyQuiz/Page'));

const QuizSearch = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/SearchQuiz/Page'));

const QuizView = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/ViewQuiz/Page'));

const ChatConversation = loadable(() => import(/* webpackChunkName: "pages.chat" */ '@metafox/chat/pages/ChatConversation/Page'));

const ChatHome = loadable(() => import(/* webpackChunkName: "pages.chat" */ '@metafox/chat/pages/HomePage/HomePage'));

const MusicAdd = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/AddMusic/Page'));

const MusicAlbumBrowse = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/BrowseAlbum/Page'));

const MusicPlaylist = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/BrowsePlaylist/Page'));

const MusicSongBrowse = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/BrowseSong/Page'));

const MusicAlbumEdit = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/EditAlbum/Page'));

const MusicPlaylistEdit = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/EditPlaylist/Page'));

const MusicSongEdit = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/EditSong/Page'));

const MusicHome = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/HomePage/Page'));

const MusicLibrary = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/MyLibrary/Page'));

const MusicAlbumSearch = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/SearchAlbum/Page'));

const MusicPlaylistSearch = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/SearchPlaylist/Page'));

const MusicSongSearch = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/SearchSong/Page'));

const MusicAlbumView = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/ViewAlbum/AlbumView'));

const MusicPlaylistView = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/ViewPlaylist/PlaylistView'));

const MusicSongView = loadable(() => import(/* webpackChunkName: "pages.music" */ '@metafox/music/pages/ViewSong/SongView'));

const AdvertiseEdit = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/EditPage/Page'));

const AdvertiseSponsorFeed = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/EditSponsorFeedPage/Page'));

const AdvertiseSponsorEdit = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/EditSponsorPage/Page'));

const AdvertiseHome = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/HomePage/Page'));

const AdvertiseInvoice = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/InvoicesPage/Page'));

const AdvertiseSponsorship = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/SponsorshipsPage/Page'));

const AdvertiseView = loadable(() => import(/* webpackChunkName: "pages.advertise" */ '@metafox/advertise/pages/ViewPage/Page'));

const EwalletHome = loadable(() => import(/* webpackChunkName: "pages.ewallet" */ '@metafox/emoney/pages/HomePage/Page'));

const EwalletRequest = loadable(() => import(/* webpackChunkName: "pages.ewallet" */ '@metafox/emoney/pages/Request/Page'));

const EwalletTransaction = loadable(() => import(/* webpackChunkName: "pages.ewallet" */ '@metafox/emoney/pages/Transaction/Page'));

const InviteHome = loadable(() => import(/* webpackChunkName: "invite.page" */ '@metafox/invite/pages/Invitation/Page'));

const InviteManage = loadable(() => import(/* webpackChunkName: "invite.page" */ '@metafox/invite/pages/Manage/Page'));

const InviteVerifyInvite_code = loadable(() => import(/* webpackChunkName: "pages.user" */ '@metafox/invite/pages/VerifyInviteCode/Page')); 
   const routes = [
  {
    "component": HomeContact,
    "path": "/contact",
    "name": "home.contact"
  },
  {
    "component": CoreError403,
    "path": "/permission-denied",
    "name": "core.error403"
  },
  {
    "component": CoreError404,
    "path": "/page-not-found",
    "name": "core.error404"
  },
  {
    "component": CoreError500,
    "path": "/error-500",
    "name": "core.error500"
  },
  {
    "component": CoreHome,
    "path": "/",
    "name": "core.home"
  },
  {
    "component": CoreHome,
    "path": "/home",
    "name": "core.home"
  },
  {
    "component": UserBrowse,
    "path": "/user/:tab(recommend|recent|featured)",
    "name": "user.browse"
  },
  {
    "component": UserCancelAccount,
    "path": "/user/remove",
    "name": "user.cancelAccount"
  },
  {
    "component": NotificationSettingChannel,
    "path": "/settings/notifications/:channel",
    "name": "notification.setting_channel"
  },
  {
    "component": UserEditProfile,
    "path": "/user/:id(\\d+)/profile",
    "name": "user.edit_profile"
  },
  {
    "component": UserPassword,
    "path": "/user/password/:tab(request|request-method|verify-request|reset|logout-all)",
    "name": "user.password"
  },
  {
    "component": UserHome,
    "path": "/user",
    "name": "user.home"
  },
  {
    "component": UserLogin,
    "path": "/login",
    "name": "user.login"
  },
  {
    "component": UserLogout,
    "path": "/logout",
    "name": "user.logout"
  },
  {
    "component": UserMfa,
    "path": "/mfa/authenticate",
    "name": "user.mfa"
  },
  {
    "component": UserProfile,
    "path": "/user/:id(\\d+)/:tab?",
    "name": "user.profile"
  },
  {
    "component": UserProfile,
    "path": "/user/:user_id/photo\\?stab=albums&album_id=:id",
    "name": "user.profile"
  },
  {
    "component": UserRegister,
    "path": "/register",
    "name": "user.register"
  },
  {
    "component": UserSearch,
    "path": "/user/search",
    "name": "user.search"
  },
  {
    "component": SettingsHome,
    "path": "/settings/:tab?",
    "name": "settings.home"
  },
  {
    "component": UserUpdatePassword,
    "path": "/user/password/update/:slug?",
    "name": "user.update_password"
  },
  {
    "component": UserVerification,
    "path": "/user/verify/:hash",
    "name": "user.verification"
  },
  {
    "component": UserVerifyAccount,
    "path": "/verify-account",
    "name": "user.verify_account"
  },
  {
    "component": NotificationHome,
    "path": "/notification",
    "name": "notification.home"
  },
  {
    "component": StaticPage,
    "path": "/static-page/:id",
    "name": "static.page"
  },
  {
    "component": PollBrowse,
    "path": "/poll/:tab(all|friend|pending|feature|sponsor|my-pending)",
    "name": "poll.browse"
  },
  {
    "component": PollEdit,
    "path": "/poll/edit/:id?",
    "name": "poll.edit"
  },
  {
    "component": PollEdit,
    "path": "/poll/add",
    "name": "poll.edit"
  },
  {
    "component": PollEdit,
    "path": "/poll/add/:slug?",
    "name": "poll.edit"
  },
  {
    "component": PollHome,
    "path": "/poll",
    "name": "poll.home"
  },
  {
    "component": PollMy,
    "path": "/poll/my",
    "name": "poll.my"
  },
  {
    "component": PollSearch,
    "path": "/poll/search",
    "name": "poll.search"
  },
  {
    "component": PollView,
    "path": "/poll/:id(\\d+)/:slug?",
    "name": "poll.view"
  },
  {
    "component": PagesBrowse,
    "path": "/pages/:tab(all|friend|invited|liked|my-pending|pending|my)",
    "name": "pages.browse"
  },
  {
    "component": PagesBrowse,
    "path": "/page/:tab(all|friend|invited|liked|my-pending|pending|my)",
    "name": "pages.browse"
  },
  {
    "component": PagesClaims,
    "path": "/pages/claims",
    "name": "pages.claims"
  },
  {
    "component": PageFeedDetail,
    "path": "/page/:id(\\d+)/feed/:feed_id(\\d+)",
    "name": "page.feedDetail"
  },
  {
    "component": PagesEdit,
    "path": "/pages/edit/:id?",
    "name": "pages.edit"
  },
  {
    "component": PagesEdit,
    "path": "/pages/add",
    "name": "pages.edit"
  },
  {
    "component": PagesEdit,
    "path": "/page/edit/:id?",
    "name": "pages.edit"
  },
  {
    "component": PagesEdit,
    "path": "/page/add",
    "name": "pages.edit"
  },
  {
    "component": PagesHome,
    "path": "/pages",
    "name": "pages.home"
  },
  {
    "component": PagesHome,
    "path": "/page",
    "name": "pages.home"
  },
  {
    "component": PagesProfile,
    "path": "/pages/:id(\\d+)/:tab?",
    "name": "pages.profile"
  },
  {
    "component": PagesProfile,
    "path": "/page/:id(\\d+)/:tab?",
    "name": "pages.profile"
  },
  {
    "component": PagesProfile,
    "path": "/page/:user_id/photo\\?stab=albums&album_id=:id",
    "name": "pages.profile"
  },
  {
    "component": PageSearch,
    "path": "/page/search/:id/\\?q=:q",
    "name": "page.search"
  },
  {
    "component": PageSearch,
    "path": "/page/search/:id/:slug?",
    "name": "page.search"
  },
  {
    "component": PagesSearch,
    "path": "/pages/search",
    "name": "pages.search"
  },
  {
    "component": PagesSearch,
    "path": "/page/type/:type_id/:name?",
    "name": "pages.search"
  },
  {
    "component": PagesSearch,
    "path": "/page/category/:category_id/:name?",
    "name": "pages.search"
  },
  {
    "component": PagesSearch,
    "path": "/page/search",
    "name": "pages.search"
  },
  {
    "component": PagesSettings,
    "path": "/page/settings/:id(\\d+)/:tab?",
    "name": "pages.settings"
  },
  {
    "component": PhotoAlbumBrowse,
    "path": "/photo/albums/:tab(all|my|friend)?",
    "name": "photo_album.browse"
  },
  {
    "component": PhotoAlbumBrowse,
    "path": "/photo/:tab(all|my|friend)-albums",
    "name": "photo_album.browse"
  },
  {
    "component": PhotoBrowse,
    "path": "/photo/:tab(all|friend|pending|my-pending)",
    "name": "photo.browse"
  },
  {
    "component": PhotoAlbumEdit,
    "path": "/photo/album/edit/:id",
    "name": "photo_album.edit"
  },
  {
    "component": PhotoAlbumEdit,
    "path": "/photo/album/add",
    "name": "photo_album.edit"
  },
  {
    "component": PhotoEdit,
    "path": "/photo/edit/:id(\\d+)",
    "name": "photo.edit"
  },
  {
    "component": PhotoEdit,
    "path": "/photo/add",
    "name": "photo.edit"
  },
  {
    "component": PhotoHome,
    "path": "/photo",
    "name": "photo.home"
  },
  {
    "component": PhotoMy,
    "path": "/photo/my",
    "name": "photo.my"
  },
  {
    "component": PhotoAlbumSearch,
    "path": "/photo/albums/search",
    "name": "photo_album.search"
  },
  {
    "component": PhotoAlbumSearch,
    "path": "/photo/albums/category/:category/:slug?",
    "name": "photo_album.search"
  },
  {
    "component": PhotoSearch,
    "path": "/photo/search",
    "name": "photo.search"
  },
  {
    "component": PhotoSearch,
    "path": "/photo/category/:category_id/:slug?",
    "name": "photo.search"
  },
  {
    "component": PhotoAlbumView,
    "path": "/photo/album/:id(\\d+)/:slug?",
    "name": "photo_album.view"
  },
  {
    "component": PhotoView,
    "path": "/media/:photo_set(\\d+)/:media_type/:media_id(\\d+)/:slug?",
    "name": "photo.view"
  },
  {
    "component": PhotoView,
    "path": "/media/album/:photo_album(\\d+)/:media_type/:media_id(\\d+)/:slug?",
    "name": "photo.view"
  },
  {
    "component": PhotoView,
    "path": "/photo/:photo_id(\\d+)/:slug?",
    "name": "photo.view"
  },
  {
    "component": PhotoView,
    "path": "/photo/:photo_set(\\d+)/:photo_id(\\d+)/:slug?",
    "name": "photo.view"
  },
  {
    "component": SavedList,
    "path": "/saved/list/:collection_id(\\d+)",
    "name": "saved.list"
  },
  {
    "component": SavedList,
    "path": "/saved/list/:collection_id(\\d+)/:slug?",
    "name": "saved.list"
  },
  {
    "component": SavedHome,
    "path": "/saved",
    "name": "saved.home"
  },
  {
    "component": SavedSearch,
    "path": "/saved/search",
    "name": "saved.search"
  },
  {
    "component": CoreSearch,
    "path": "/search/:view?",
    "name": "core.search"
  },
  {
    "component": GroupsAdd,
    "path": "/group/add",
    "name": "groups.add"
  },
  {
    "component": GroupsBrowse,
    "path": "/group/:tab(all|friend|invited|joined|pending|my-pending)",
    "name": "groups.browse"
  },
  {
    "component": GroupFeedDetail,
    "path": "/group/:id(\\d+)/feed/:feed_id(\\d+)",
    "name": "group.feedDetail"
  },
  {
    "component": GroupsGuestBrowse,
    "path": "/group/:tab(all)",
    "name": "groups.guestBrowse"
  },
  {
    "component": GroupsHome,
    "path": "/group",
    "name": "groups.home"
  },
  {
    "component": GroupsManage,
    "path": "/group/manage/:id(\\d+)/:tab?",
    "name": "groups.manage"
  },
  {
    "component": GroupsManageMyContent,
    "path": "/group/:id/review_my_content/:tab?",
    "name": "groups.manageMyContent"
  },
  {
    "component": GroupsMy,
    "path": "/group/my",
    "name": "groups.my"
  },
  {
    "component": GroupProfile,
    "path": "/group/:id(\\d+)/:tab?",
    "name": "group.profile"
  },
  {
    "component": GroupProfile,
    "path": "/group/:user_id/photo\\?stab=albums&album_id=:id",
    "name": "group.profile"
  },
  {
    "component": GroupsSearch,
    "path": "/group/search",
    "name": "groups.search"
  },
  {
    "component": GroupsSearch,
    "path": "/group/type/:type_id/:name?",
    "name": "groups.search"
  },
  {
    "component": GroupsSearch,
    "path": "/group/category/:category_id/:slug?",
    "name": "groups.search"
  },
  {
    "component": GroupSearch,
    "path": "/group/search/:id/\\?q=:q",
    "name": "group.search"
  },
  {
    "component": GroupSearch,
    "path": "/group/search/:id/:slug?",
    "name": "group.search"
  },
  {
    "component": GroupsSetting,
    "path": "/group/settings/:id(\\d+)/:tab?",
    "name": "groups.setting"
  },
  {
    "component": FriendsBirthday,
    "path": "/friend/birthday",
    "name": "friends.birthday"
  },
  {
    "component": FriendListDetail,
    "path": "/friend/list/:list_id(\\d+)/:slug?",
    "name": "friend.listDetail"
  },
  {
    "component": FriendHome,
    "path": "/friend",
    "name": "friend.home"
  },
  {
    "component": FriendIncomingRequests,
    "path": "/friend/requests",
    "name": "friend.incomingRequests"
  },
  {
    "component": FriendSearch,
    "path": "/friend/search",
    "name": "friend.search"
  },
  {
    "component": FriendSendRequests,
    "path": "/friend/send-requests",
    "name": "friend.sendRequests"
  },
  {
    "component": FriendWelcomeRequests,
    "path": "/friend/welcome",
    "name": "friend.welcomeRequests"
  },
  {
    "component": ForumPostBrowse,
    "path": "/forum/:tab(pending|my-pending)-post",
    "name": "forum_post.browse"
  },
  {
    "component": ForumThreadBrowse,
    "path": "/forum/:tab(my|my-pending|subscribed|history|pending|wiki)-thread",
    "name": "forum_thread.browse"
  },
  {
    "component": ForumThreadEdit,
    "path": "/forum/thread/edit/:id/:slug?",
    "name": "forum_thread.edit"
  },
  {
    "component": ForumThreadEdit,
    "path": "/forum/thread/add",
    "name": "forum_thread.edit"
  },
  {
    "component": ForumThreadEdit,
    "path": "/forum/thread/add/:slug?",
    "name": "forum_thread.edit"
  },
  {
    "component": ForumHome,
    "path": "/forum",
    "name": "forum.home"
  },
  {
    "component": ForumSearch,
    "path": "/forum/search",
    "name": "forum.search"
  },
  {
    "component": ForumSearch,
    "path": "/forum/tag/:tag",
    "name": "forum.search"
  },
  {
    "component": ForumView,
    "path": "/forum/:id(\\d+)/:slug?",
    "name": "forum.view"
  },
  {
    "component": ForumThreadView,
    "path": "/forum/thread/:id(\\d+)/:slug?",
    "name": "forum_thread.view"
  },
  {
    "component": EventAll,
    "path": "/event/all",
    "name": "event.all"
  },
  {
    "component": EventBrowse,
    "path": "/event/:tab(pending|invites|my-pending)",
    "name": "event.browse"
  },
  {
    "component": EventFeedDetail,
    "path": "/event/:id(\\d+)/feed/:feed_id(\\d+)",
    "name": "event.feedDetail"
  },
  {
    "component": EventFeedDetail,
    "path": "/event/:id(\\d+)/:slug?/feed/:feed_id(\\d+)",
    "name": "event.feedDetail"
  },
  {
    "component": EventEdit,
    "path": "/event/edit/:id",
    "name": "event.edit"
  },
  {
    "component": EventEdit,
    "path": "/event/add",
    "name": "event.edit"
  },
  {
    "component": EventFriend,
    "path": "/event/friend",
    "name": "event.friend"
  },
  {
    "component": EventHome,
    "path": "/event",
    "name": "event.home"
  },
  {
    "component": EventHosted,
    "path": "/event/hosted",
    "name": "event.hosted"
  },
  {
    "component": EventInvites,
    "path": "/event/invites",
    "name": "event.invites"
  },
  {
    "component": EventPast,
    "path": "/event/past",
    "name": "event.past"
  },
  {
    "component": EventSearch,
    "path": "/event/search",
    "name": "event.search"
  },
  {
    "component": EventSearch,
    "path": "/event/category/:category_id(\\d+)/:slug?",
    "name": "event.search"
  },
  {
    "component": EventSearchMap,
    "path": "/event/search-map",
    "name": "event.search_map"
  },
  {
    "component": EventView,
    "path": "/event/:id(\\d+)/:slug?",
    "name": "event.view"
  },
  {
    "component": BlogBrowse,
    "path": "/blog/:tab(friend|all|pending|feature|spam|draft|my-pending)",
    "name": "blog.browse"
  },
  {
    "component": BlogEdit,
    "path": "/blog/edit/:id",
    "name": "blog.edit"
  },
  {
    "component": BlogEdit,
    "path": "/blog/add",
    "name": "blog.edit"
  },
  {
    "component": BlogHome,
    "path": "/blog",
    "name": "blog.home"
  },
  {
    "component": BlogMy,
    "path": "/blog/my",
    "name": "blog.my"
  },
  {
    "component": BlogSearch,
    "path": "/blog/search",
    "name": "blog.search"
  },
  {
    "component": BlogSearch,
    "path": "/blog/tag/:tag",
    "name": "blog.search"
  },
  {
    "component": BlogSearch,
    "path": "/blog/category/:category_id/:slug?",
    "name": "blog.search"
  },
  {
    "component": BlogView,
    "path": "/blog/:id(\\d+)/:slug?",
    "name": "blog.view"
  },
  {
    "component": AnnouncementView,
    "path": "/announcement/:id(\\d+)/:slug?",
    "name": "announcement.view"
  },
  {
    "component": FeedHashtag,
    "path": "/hashtag/search",
    "name": "feed.hashtag"
  },
  {
    "component": FeedHashtag,
    "path": "/hashtag/:q",
    "name": "feed.hashtag"
  },
  {
    "component": FeedManageHidden,
    "path": "/manage-hidden",
    "name": "feed.manageHidden"
  },
  {
    "component": FeedView,
    "path": "/feed/:id(\\d+)",
    "name": "feed.view"
  },
  {
    "component": FeedView,
    "path": "/activity_post/:id(\\d+)",
    "name": "feed.view"
  },
  {
    "component": ActivityPointConversion_request,
    "path": "/activitypoint/conversion-request",
    "name": "activity_point.conversion_request"
  },
  {
    "component": ActivityPointHistory,
    "path": "/activitypoint/transactions-history",
    "name": "activity_point.history"
  },
  {
    "component": ActivityPointHome,
    "path": "/activitypoint",
    "name": "activity_point.home"
  },
  {
    "component": ActivityPointHow_to_earn,
    "path": "/activitypoint/how-to-earn",
    "name": "activity_point.how_to_earn"
  },
  {
    "component": ActivityPointPackages,
    "path": "/activitypoint",
    "name": "activity_point.packages"
  },
  {
    "component": ActivityPointPackages,
    "path": "/activitypoint/packages",
    "name": "activity_point.packages"
  },
  {
    "component": ActivityPointTransactions_package,
    "path": "/activitypoint/transactions-package",
    "name": "activity_point.transactions_package"
  },
  {
    "component": SubscriptionHome,
    "path": "/subscription",
    "name": "subscription.home"
  },
  {
    "component": SubscriptionPackage,
    "path": "/subscription/package",
    "name": "subscription.package"
  },
  {
    "component": SubscriptionView,
    "path": "/subscription/:id(\\d+)/:slug?",
    "name": "subscription.view"
  },
  {
    "component": VideoBrowse,
    "path": "/video/:tab(all|friend|pending|my-pending)",
    "name": "video.browse"
  },
  {
    "component": VideoEdit,
    "path": "/video/edit/:id",
    "name": "video.edit"
  },
  {
    "component": VideoHome,
    "path": "/video",
    "name": "video.home"
  },
  {
    "component": VideoMy,
    "path": "/video/my",
    "name": "video.my"
  },
  {
    "component": VideoSearch,
    "path": "/video/search",
    "name": "video.search"
  },
  {
    "component": VideoSearch,
    "path": "/video/category/:category_id/:slug?",
    "name": "video.search"
  },
  {
    "component": VideoShare,
    "path": "/video/share",
    "name": "video.share"
  },
  {
    "component": VideoView,
    "path": "/video/play/:id/:slug?",
    "name": "video.view"
  },
  {
    "component": VideoView,
    "path": "/media/:photo_set(\\d+)/video/:id/:slug?",
    "name": "video.view"
  },
  {
    "component": VideoView,
    "path": "/media/album/:photo_album(\\d+)/video/:id/:slug?",
    "name": "video.view"
  },
  {
    "component": MarketplaceInvoiceBought,
    "path": "/marketplace/invoice-bought",
    "name": "marketplace_invoice.bought"
  },
  {
    "component": MarketplaceInvoiceMy,
    "path": "/marketplace/invoice",
    "name": "marketplace_invoice.my"
  },
  {
    "component": MarketplaceBrowse,
    "path": "/marketplace/:tab(all|friend|recent|invite|history|pending|expire|my-pending)",
    "name": "marketplace.browse"
  },
  {
    "component": MarketplaceEdit,
    "path": "/marketplace/add",
    "name": "marketplace.edit"
  },
  {
    "component": MarketplaceEdit,
    "path": "/marketplace/edit/:id",
    "name": "marketplace.edit"
  },
  {
    "component": MarketplaceEdit,
    "path": "/marketplace/add/:slug?",
    "name": "marketplace.edit"
  },
  {
    "component": MarketplaceHome,
    "path": "/marketplace",
    "name": "marketplace.home"
  },
  {
    "component": MarketplaceMy,
    "path": "/marketplace/my",
    "name": "marketplace.my"
  },
  {
    "component": MarketplaceSearch,
    "path": "/marketplace/search",
    "name": "marketplace.search"
  },
  {
    "component": MarketplaceSearch,
    "path": "/marketplace/category/:category_id(\\d+)/:slug?",
    "name": "marketplace.search"
  },
  {
    "component": MarketplaceSearchMap,
    "path": "/marketplace/search-map",
    "name": "marketplace.search_map"
  },
  {
    "component": MarketplaceInvoiceSold,
    "path": "/marketplace/invoice-sold",
    "name": "marketplace_invoice.sold"
  },
  {
    "component": MarketplaceInvoiceView,
    "path": "/marketplace/invoice/:id(\\d+)/:slug?",
    "name": "marketplace_invoice.view"
  },
  {
    "component": MarketplaceView,
    "path": "/marketplace/:id(\\d+)",
    "name": "marketplace.view"
  },
  {
    "component": MarketplaceView,
    "path": "/marketplace/view/:id",
    "name": "marketplace.view"
  },
  {
    "component": MarketplaceView,
    "path": "/marketplace/:id/:slug",
    "name": "marketplace.view"
  },
  {
    "component": QuizBrowse,
    "path": "/quiz/:tab(all|friend|pending|feature|sponsor|my-pending)",
    "name": "quiz.browse"
  },
  {
    "component": QuizEdit,
    "path": "/quiz/edit/:id?",
    "name": "quiz.edit"
  },
  {
    "component": QuizEdit,
    "path": "/quiz/add",
    "name": "quiz.edit"
  },
  {
    "component": QuizHome,
    "path": "/quiz",
    "name": "quiz.home"
  },
  {
    "component": QuizMy,
    "path": "/quiz/my",
    "name": "quiz.my"
  },
  {
    "component": QuizSearch,
    "path": "/quiz/search",
    "name": "quiz.search"
  },
  {
    "component": QuizView,
    "path": "/quiz/:id(\\d+)/:slug?",
    "name": "quiz.view"
  },
  {
    "component": ChatConversation,
    "path": "/messages/:rid(\\d+)",
    "name": "chat.conversation"
  },
  {
    "component": ChatHome,
    "path": "/messages",
    "name": "chat.home"
  },
  {
    "component": MusicAdd,
    "path": "/music/add",
    "name": "music.add"
  },
  {
    "component": MusicAlbumBrowse,
    "path": "/music/albums",
    "name": "music_album.browse"
  },
  {
    "component": MusicAlbumBrowse,
    "path": "/music/:tab(my|friend|featured)-albums",
    "name": "music_album.browse"
  },
  {
    "component": MusicPlaylist,
    "path": "/music/playlists",
    "name": "music.playlist"
  },
  {
    "component": MusicPlaylist,
    "path": "/music/:tab(my|friend|featured|all)-playlists",
    "name": "music.playlist"
  },
  {
    "component": MusicSongBrowse,
    "path": "/music/song",
    "name": "music_song.browse"
  },
  {
    "component": MusicSongBrowse,
    "path": "/music/:tab(my|friend|featured|pending|my-pending)",
    "name": "music_song.browse"
  },
  {
    "component": MusicAlbumEdit,
    "path": "/music/album/edit/:id",
    "name": "music_album.edit"
  },
  {
    "component": MusicPlaylistEdit,
    "path": "/music/playlist/edit/:id",
    "name": "music_playlist.edit"
  },
  {
    "component": MusicPlaylistEdit,
    "path": "/music/playlist/add",
    "name": "music_playlist.edit"
  },
  {
    "component": MusicSongEdit,
    "path": "/music/song/edit/:id",
    "name": "music_song.edit"
  },
  {
    "component": MusicHome,
    "path": "/music",
    "name": "music.home"
  },
  {
    "component": MusicLibrary,
    "path": "/music/my-library",
    "name": "music.library"
  },
  {
    "component": MusicAlbumSearch,
    "path": "/music/album/search",
    "name": "music_album.search"
  },
  {
    "component": MusicPlaylistSearch,
    "path": "/music/playlist/search",
    "name": "music_playlist.search"
  },
  {
    "component": MusicSongSearch,
    "path": "/music/search",
    "name": "music_song.search"
  },
  {
    "component": MusicSongSearch,
    "path": "/music/genre/:category(\\d+)/:slug?",
    "name": "music_song.search"
  },
  {
    "component": MusicAlbumView,
    "path": "/music/album/:id(\\d+)/:slug?",
    "name": "music_album.view"
  },
  {
    "component": MusicPlaylistView,
    "path": "/music/playlist/:id(\\d+)/:slug?",
    "name": "music_playlist.view"
  },
  {
    "component": MusicSongView,
    "path": "/music/:id(\\d+)/:slug?",
    "name": "music_song.view"
  },
  {
    "component": MusicSongView,
    "path": "/music/song/:id(\\d+)/:slug?",
    "name": "music_song.view"
  },
  {
    "component": AdvertiseEdit,
    "path": "/advertise/edit/:id",
    "name": "advertise.edit"
  },
  {
    "component": AdvertiseEdit,
    "path": "/advertise/add",
    "name": "advertise.edit"
  },
  {
    "component": AdvertiseSponsorFeed,
    "path": "/advertise/sponsor/feed/add",
    "name": "advertise.sponsor.feed"
  },
  {
    "component": AdvertiseSponsorEdit,
    "path": "/advertise/sponsor/edit/:id",
    "name": "advertise.sponsor.edit"
  },
  {
    "component": AdvertiseSponsorEdit,
    "path": "/advertise/sponsor/add",
    "name": "advertise.sponsor.edit"
  },
  {
    "component": AdvertiseHome,
    "path": "/advertise",
    "name": "advertise.home"
  },
  {
    "component": AdvertiseHome,
    "path": "/advertise/all",
    "name": "advertise.home"
  },
  {
    "component": AdvertiseInvoice,
    "path": "/advertise/invoice",
    "name": "advertise.invoice"
  },
  {
    "component": AdvertiseSponsorship,
    "path": "/advertise/sponsor",
    "name": "advertise.sponsorship"
  },
  {
    "component": AdvertiseView,
    "path": "/advertise/:id(\\d+)",
    "name": "advertise.view"
  },
  {
    "component": EwalletHome,
    "path": "/ewallet",
    "name": "ewallet.home"
  },
  {
    "component": EwalletRequest,
    "path": "/ewallet/request",
    "name": "ewallet.request"
  },
  {
    "component": EwalletTransaction,
    "path": "/ewallet/transaction",
    "name": "ewallet.transaction"
  },
  {
    "component": InviteHome,
    "path": "/invite",
    "name": "invite.home"
  },
  {
    "component": InviteManage,
    "path": "/invite/manage",
    "name": "invite.manage"
  },
  {
    "component": InviteVerifyInvite_code,
    "path": "/invite/verify/:slug?",
    "name": "invite.verify_invite_code"
  }
];

/* export modal */
import PollViewModal from '@metafox/poll/pages/ViewModal/PollView';
import MediaViewModal from '@metafox/photo/pages/ViewMediaModal/Page';

const BlogViewModal = loadable(() => import(/* webpackChunkName: "pages.blog" */ '@metafox/blog/pages/ViewModal/BlogView'));

const AnnouncementViewModal = loadable(() => import(/* webpackChunkName: "pages.announcement" */ '@metafox/announcement/pages/ViewAnnouncementModal/Page'));
import VideoViewModal from '@metafox/video/pages/VideoViewModal/VideoView';
import MarketplaceViewModal from '@metafox/marketplace/pages/ViewModal/ListingView';

const QuizViewModal = loadable(() => import(/* webpackChunkName: "pages.quiz" */ '@metafox/quiz/pages/ViewModal/QuizView')); 
   const modals = [
  {
    "component": PollViewModal,
    "path": "/poll/:id(\\d+)/:slug?",
    "name": "poll.viewModal"
  },
  {
    "component": MediaViewModal,
    "path": "/photo/:photo_id(\\d+)/:slug?",
    "name": "media.viewModal"
  },
  {
    "component": MediaViewModal,
    "path": "/photo/:photo_set(\\d+)/:photo_id(\\d+)/:slug?",
    "name": "media.viewModal"
  },
  {
    "component": MediaViewModal,
    "path": "/media/:photo_set(\\d+)/:media_type/:photo_id(\\d+)/:slug?",
    "name": "media.viewModal"
  },
  {
    "component": MediaViewModal,
    "path": "/media/album/:photo_album(\\d+)/:media_type/:photo_id(\\d+)/:slug?",
    "name": "media.viewModal"
  },
  {
    "component": BlogViewModal,
    "path": "/blog/:id(\\d+)/:slug?",
    "name": "blog.viewModal"
  },
  {
    "component": AnnouncementViewModal,
    "path": "/announcement/:id(\\d+)/:slug?",
    "name": "announcement.viewModal"
  },
  {
    "component": VideoViewModal,
    "path": "/video/play/:id/:slug?",
    "name": "video.viewModal"
  },
  {
    "component": MarketplaceViewModal,
    "path": "/marketplace/:id",
    "name": "marketplace.viewModal"
  },
  {
    "component": QuizViewModal,
    "path": "/quiz/:id(\\d+)/:slug?",
    "name": "quiz.viewModal"
  }
];

/* export popoverHandlers*/
const popoverHandlers  = [
  {
    "component": "user.popover.UserProfilePopup",
    "path": "/user/:id"
  },
  {
    "component": "page.popover.pageProfilePopup",
    "path": "/page/:id"
  },
  {
    "component": "reaction.popover.ReactionThisItem",
    "path": "/reactions/:identity"
  },
  {
    "component": "group.popover.groupProfilePopup",
    "path": "/group/:id"
  }
]
  export default function injector(config: any) {
    config.routes=routes;
    config.modals=modals;
    config.popoverHandlers=popoverHandlers;
}
