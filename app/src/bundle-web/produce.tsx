/* eslint-disable */

  import coreSagaHandleActionFeedbackSaga from '@metafox/framework/sagas/handleActionFeedback';
import CoreRequestSaga from '@metafox/framework/sagas/handleRequest';
import navigateSaga from '@metafox/framework/sagas/navigate';
import userPreferenceSaga from '@metafox/framework/sagas/userPreference';
import metafoxDialogSaga from '@metafox/dialog/sagas/dialog';
import metafoxIntlSaga from '@metafox/intl/sagas/intl';
import sagaReloadEntitySaga from '@metafox/core/reducers/reloadEntity';
import abortControllerSaga from '@metafox/core/sagas/abortController';
import coreSagaApproveItemSaga from '@metafox/core/sagas/approveItem';
import coreChangeLanguageSaga from '@metafox/core/sagas/changeLanguage';
import coreChooseThemeSaga from '@metafox/core/sagas/chooseTheme';
import sagaCoreCloseDialogSaga from '@metafox/core/sagas/closeDialog';
import coreActionMenuSagaSaga from '@metafox/core/sagas/closeMenu';
import coreSagaCodeGeneratorSaga from '@metafox/core/sagas/codeGenerator';
import sagaCoreComingSoonSaga from '@metafox/core/sagas/comingSoon';
import sagaCoreRefreshTokenSaga from '@metafox/core/sagas/coreRefreshToken';
import sagaCoreSettingSaga from '@metafox/core/sagas/coreSetting';
import sagaCoreStatusSaga from '@metafox/core/sagas/coreStatus';
import captchaTokenSaga from '@metafox/core/sagas/getCaptcha';
import captchaImageTokenSaga from '@metafox/core/sagas/getCaptchaImage';
import captchaImageDialogSaga from '@metafox/core/sagas/getCaptchaImageDialog';
import installFolderSaga from '@metafox/core/sagas/installFolder';
import layoutBackendSagaSaga from '@metafox/core/sagas/layoutBackendSaga';
import licenseRecheckSaga from '@metafox/core/sagas/licenseRecheck';
import menuClickedSaga from '@metafox/core/sagas/menuClicked';
import sagaMultiStepFormSaga from '@metafox/core/sagas/multiStepForm';
import normalizeSaga from '@metafox/core/sagas/normalize';
import corePageMetaSaga from '@metafox/core/sagas/pageMeta';
import coreFetchPreviewPhotoSaga from '@metafox/core/sagas/parserPreviewPhoto';
import requestActionSaga from '@metafox/core/sagas/requestAction';
import rowDataGridSaga from '@metafox/core/sagas/rowDataGrid';
import coreTranslateLanguageSaga from '@metafox/core/sagas/translate';
import coreFileUploadSaga from '@metafox/core/sagas/upload';
import coreCopyLinkSaga from '@metafox/core/sagas/copyLink';
import coreDeleteItemSaga from '@metafox/core/sagas/deleteItem';
import coreDownloadItemSaga from '@metafox/core/sagas/downloadItem';
import coreEditFeedItemSaga from '@metafox/core/sagas/editFeedItem';
import coreEditItemSaga from '@metafox/core/sagas/editItem';
import coreEditItemLocalSaga from '@metafox/core/sagas/editItemLocal';
import coreFeatureItemSaga from '@metafox/core/sagas/featureItem';
import coreFetchDetailSagaSaga from '@metafox/core/sagas/fetchDetailSaga';
import coreFormSearchSubmitSaga from '@metafox/core/sagas/formSearchSubmit';
import coreFormSubmitSaga from '@metafox/core/sagas/formSubmit';
import coreGetStaticsSaga from '@metafox/core/sagas/getStatics';
import corePaginationSagaSaga from '@metafox/core/sagas/paginationSaga';
import corePresentAppMenuSaga from '@metafox/core/sagas/presentAppMenu';
import corePresentItemMenuSaga from '@metafox/core/sagas/presentItemMenu';
import coreRedirectToSaga from '@metafox/core/sagas/redirectTo';
import coreRefreshItemSaga from '@metafox/core/sagas/refreshItem';
import coreRegisterFCMSaga from '@metafox/core/sagas/registerFCM';
import coreShowReportDialogSagaSaga from '@metafox/core/sagas/showReportDialogSaga';
import coreSponsorItemSaga from '@metafox/core/sagas/sponsorItem';
import coreSponsorItemInFeedSaga from '@metafox/core/sagas/sponsorItemInFeed';
import coreSubmitActionSaga from '@metafox/core/sagas/submitAction';
import installSaga from '@metafox/app/sagas/store';
import settingsAccountSettingsSaga from '@metafox/user/sagas/accountSettings';
import sagaUserBlockItemSaga from '@metafox/user/sagas/blockItem';
import userBootstrapSaga from '@metafox/user/sagas/bootstrap';
import userDeclineUserSaga from '@metafox/user/sagas/declineUser';
import userEditProfileSaga from '@metafox/user/sagas/editProfile';
import sagaEditProfileCoverSaga from '@metafox/user/sagas/editProfileCover';
import userSagaEditProfileHeaderAvatarSaga from '@metafox/user/sagas/editProfileHeaderAvatar';
import settingsEmailNotificationSettingsSaga from '@metafox/user/sagas/emailNotificationSettings';
import sagaUserForgotPasswordSaga from '@metafox/user/sagas/forgotPassword';
import sagaFriendRequestSaga from '@metafox/user/sagas/friendRequest';
import mailInActiveNavigateSaga from '@metafox/user/sagas/inactive';
import settingsInvisibleSettingsSaga from '@metafox/user/sagas/invisibleSettings';
import shortcutUpdateItemSaga from '@metafox/user/sagas/manageShortcut';
import userAuthenticatorMfaSaga from '@metafox/user/sagas/mfa';
import settingsNotificationSettingsSaga from '@metafox/user/sagas/notificationSettings';
import userSagaFriendRequestSaga from '@metafox/user/sagas/pokeItem';
import userSagaShowDialogLoginSaga from '@metafox/user/sagas/presentLoginDialog';
import settingsProfileMenuSaga from '@metafox/user/sagas/profileMenu';
import settingsProfilePrivacySaga from '@metafox/user/sagas/profilePrivacy';
import userRegisterSaga from '@metafox/user/sagas/register';
import sagaResendVerifySaga from '@metafox/user/sagas/resendVerify';
import settingsReviewPostsSaga from '@metafox/user/sagas/reviewPosts';
import settingsSharingItemPrivacySaga from '@metafox/user/sagas/sharingItemPrivacy';
import settingsSmsNotificationSettingsSaga from '@metafox/user/sagas/smsNotifcationSettings';
import userVerifySaga from '@metafox/user/sagas/verifyRegister';
import userLoginSaga from '@metafox/user/sagas/login';
import userLoginByTokenSaga from '@metafox/user/sagas/loginByToken';
import userLogoutSaga from '@metafox/user/sagas/logout';
import sagaReportItemSaga from '@metafox/report/sagas/reportItem';
import sagaReportToOwnerSaga from '@metafox/report/sagas/reportToOwner';
import notificationSaga from '@metafox/notification/sagas/notification';
import addPollSaga from '@metafox/poll/sagas/addPoll';
import pollSagaSubmitPollSaga from '@metafox/poll/sagas/submitPoll';
import updatedPollSaga from '@metafox/poll/sagas/updatedPoll';
import sagaPagesClaimPageSaga from '@metafox/pages/sagas/claimPage';
import sagaPageFollowSaga from '@metafox/pages/sagas/followPage';
import friendSagaPageSuggestionsSaga from '@metafox/pages/sagas/getPageSuggestions';
import sagaPagesManagePageSaga from '@metafox/pages/sagas/managePage';
import pageSagaGetMemberSaga from '@metafox/pages/sagas/pageFriendPicker';
import sagaPageMenuSaga from '@metafox/pages/sagas/pageManageMenu';
import sagaPagePrivacySaga from '@metafox/pages/sagas/pagePrivacy';
import updatedPagesSaga from '@metafox/pages/sagas/updatedPages';
import sagaPagesReassignOwnerSaga from '@metafox/pages/sagas/reassignOwner';
import sagaRequestMembershipSaga from '@metafox/pages/sagas/requestMembership';
import sagaPageSearchInPageSaga from '@metafox/pages/sagas/searchInPage';
import corePhotoQuickAddToAlbumSaga from '@metafox/photo/sagas/addPhotoNavigate';
import photoSagaAndroidSupportChoosePhotoSaga from '@metafox/photo/sagas/androidSupportChoosePhoto';
import photoSagaApproveAlbumItemSaga from '@metafox/photo/sagas/approveAlbumItem';
import photoSagaDeletePhotoSaga from '@metafox/photo/sagas/deletePhoto';
import photoSagaOpenPhotoViewSaga from '@metafox/photo/sagas/openPhotoView';
import photoSagaPhotoTagsSaga from '@metafox/photo/sagas/photoTags';
import updatedPhotoSaga from '@metafox/photo/sagas/updatedPhoto';
import updatedPhotoAlbumSaga from '@metafox/photo/sagas/updatedPhotoAlbum';
import updatedPhotoSetSaga from '@metafox/photo/sagas/updatedPhotoSet';
import albumFormSubmitSaga from '@metafox/photo/sagas/uploadAlbumItem';
import photoAlbum_detailFormSubmitSaga from '@metafox/photo/sagas/uploadPhotoAlbum';
import photoFormSubmitSaga from '@metafox/photo/sagas/uploadPhotos';
import photoSagaDownloadItemSaga from '@metafox/photo/sagas/downloadItem';
import photoPaginationSagaSaga from '@metafox/photo/sagas/paginationPhotoList';
import sagaSaveditemsGetCollectionItemSaga from '@metafox/saved/sagas/getCollectionOfItem';
import sagaSaveditemsMarkAsOpenedSaga from '@metafox/saved/sagas/markAsOpened';
import saveSaveItemSaga from '@metafox/saved/sagas/saveItem';
import saveSaveListSaga from '@metafox/saved/sagas/saveList';
import searchRecentSearchSaga from '@metafox/search/sagas/recentSearch';
import searchSuggestionsSaga from '@metafox/search/sagas/suggestion';
import stickerSagaStickerSaga from '@metafox/sticker/sagas/stickerPicker';
import reactionBootstrapSaga from '@metafox/reaction/sagas/bootstrap';
import reactionReactionItemSaga from '@metafox/reaction/sagas/reactionItem';
import reactionShowPeopleWhoReactThisItemSaga from '@metafox/reaction/sagas/showPeopleWhoReactThisItem';
import groupSagaAnnouncementSaga from '@metafox/group/sagas/announcement';
import groupSagaGenerateLinkInviteSaga from '@metafox/group/sagas/generateLinkInvite';
import friendSagaGroupSuggestionsSaga from '@metafox/group/sagas/getGroupSuggestions';
import groupSagaGetMemberSaga from '@metafox/group/sagas/getMemberPicker';
import groupSagaBlockMemberSaga from '@metafox/group/sagas/groupBlockMember';
import sagaGroupFollowSaga from '@metafox/group/sagas/groupFollow';
import sagaGroupInvitationsSaga from '@metafox/group/sagas/groupInvitations';
import sagaGroupMenuSaga from '@metafox/group/sagas/groupManageMenu';
import sagaGroupModerationRightsSaga from '@metafox/group/sagas/groupModerationRights';
import groupSagaMuteMemberSaga from '@metafox/group/sagas/groupMuteMember';
import sagaGroupPendingRequestSaga from '@metafox/group/sagas/groupPendingRequests';
import sagaGroupPrivacySaga from '@metafox/group/sagas/groupPrivacy';
import sagaGroupReportedContentSaga from '@metafox/group/sagas/groupReportedContent';
import sagaGroupRuleSaga from '@metafox/group/sagas/groupRule';
import sagaGroupMembershipQuestionSaga from '@metafox/group/sagas/membershipQuestion';
import sagaGroupMyPendingManageSaga from '@metafox/group/sagas/myPendingManage';
import sagaGroupPendingPostSaga from '@metafox/group/sagas/pendingPost';
import updateGroupsSaga from '@metafox/group/sagas/updatedGroups';
import sagaGroupUpdateInfoSaga from '@metafox/group/sagas/updateInfoGroup';
import sagaGroupManagerGroupSaga from '@metafox/group/sagas/managerGroup';
import groupSagaPresentMutualFriendsSaga from '@metafox/group/sagas/presentMutualFriends';
import sagaGroupSearchSaga from '@metafox/group/sagas/searchGroup';
import friendRequestSaga from '@metafox/friend/sagas/friend_request';
import friendSaga from '@metafox/friend/sagas/friend';
import friendSagaFriendSuggestionsSaga from '@metafox/friend/sagas/getFriendSuggestions';
import friendSagaSuggestionsSaga from '@metafox/friend/sagas/suggestions';
import friendEditListSaga from '@metafox/friend/sagas/friendList';
import friendSagaFriendPickerSaga from '@metafox/friend/sagas/friendPicker';
import friendSagaPresentFriendsSaga from '@metafox/friend/sagas/presentFriends';
import friendSagaPresentMutualFriendsSaga from '@metafox/friend/sagas/presentMutualFriends';
import forumSagaApproveItemSaga from '@metafox/forum/sagas/approveItem';
import forumThreadSagaCloseItemSaga from '@metafox/forum/sagas/closeItem';
import forumThreadSagaCopyItemSaga from '@metafox/forum/sagas/copyItem';
import forumPostSagaEditItemSaga from '@metafox/forum/sagas/editPost';
import forumThreadSagaMergeItemSaga from '@metafox/forum/sagas/mergeItem';
import forumThreadSagaMoveThreadSaga from '@metafox/forum/sagas/moveThread';
import forumPostSagaQuotePostSaga from '@metafox/forum/sagas/quotePost';
import forumThreadSagaStickItemSaga from '@metafox/forum/sagas/stickItem';
import forumThreadSagaSubscribeItemSaga from '@metafox/forum/sagas/subscribeItem';
import forumThreadSagaUpdatedItemSaga from '@metafox/forum/sagas/updatedItem';
import eventSagaExportItemSaga from '@metafox/event/sagas/exportItem';
import eventManageInviteSaga from '@metafox/event/sagas/manageInvite';
import eventRsvpSaga from '@metafox/event/sagas/rsvp';
import updatedEventSaga from '@metafox/event/sagas/updatedEvent';
import eventManageGuestSaga from '@metafox/event/sagas/manageGuest';
import eventManageHostInviteSaga from '@metafox/event/sagas/manageHost';
import commentCaptchaProcessSaga from '@metafox/comment/sagas/captchaComment';
import commentCommentComposerSaga from '@metafox/comment/sagas/commentComposer';
import commentSagaDeleteCommentSaga from '@metafox/comment/sagas/deleteComment';
import commentSagaEditCommentSaga from '@metafox/comment/sagas/editComment';
import commentGetUserCommentSaga from '@metafox/comment/sagas/getUserComment';
import commentSagaHideCommentSaga from '@metafox/comment/sagas/hideComment';
import commentShowHistoryDialogSaga from '@metafox/comment/sagas/historyComment';
import commentOnPressedCommentActButtonSaga from '@metafox/comment/sagas/onPressedCommentActButton';
import commentOnPressedReplyActButtonSaga from '@metafox/comment/sagas/onPressedReplyActButton';
import commentRemovePreviewLinkSaga from '@metafox/comment/sagas/removePreviewLink';
import commentViewMoreCommentsSaga from '@metafox/comment/sagas/viewMoreComment';
import commentPaginationSagaSaga from '@metafox/comment/sagas/paginationComment';
import commentToggleItemCommentsSaga from '@metafox/comment/sagas/toggleItemComments';
import blogSagaPublishItemSaga from '@metafox/blog/sagas/publishItem';
import blogSagaUpdatedItemSaga from '@metafox/blog/sagas/updatedItem';
import bgstatusBootstrapSaga from '@metafox/bgstatus/sagas/bootstrap';
import announcementGetAnnouncementListSaga from '@metafox/announcement/saga/announcement';
import sagaFeedCheckNewFeedSaga from '@metafox/feed/sagas/checkNewFeed';
import feedHideAllInFeedSaga from '@metafox/feed/sagas/hideAllInFeed';
import sagaUserManageHiddenSaga from '@metafox/feed/sagas/manageHidden';
import sagaFeedPagingRefreshSaga from '@metafox/feed/sagas/pagingRefesh';
import sagaFeedPendingPostSaga from '@metafox/feed/sagas/pendingPost';
import pinFeedSaga from '@metafox/feed/sagas/pinFeed';
import coreRemoveFeedSaga from '@metafox/feed/sagas/removeFeed';
import feedSnoozeInFeedSaga from '@metafox/feed/sagas/snoozeInFeed';
import sagaFeedSortFeedSaga from '@metafox/feed/sagas/sortFeed';
import feedSagaStatusComposerSaga from '@metafox/feed/sagas/statusComposer';
import coreViewEditHistorySaga from '@metafox/feed/sagas/viewEditHistory';
import coreUpdateFeedItemSaga from '@metafox/feed/sagas/editFeedItem';
import coreUpdateFeedScheduleSaga from '@metafox/feed/sagas/editScheudleFeed';
import feedHideFeedItemSaga from '@metafox/feed/sagas/hideItem';
import feedRemoveTaggedFriendSaga from '@metafox/feed/sagas/removeTagFriend';
import feedSagaScheduleFeedSaga from '@metafox/feed/sagas/scheduleFeed';
import coreUpdatePrivacyFeedItemSaga from '@metafox/feed/sagas/updatePrivacyFeedItem';
import shareOnShareItemPressSaga from '@metafox/share/sagas/onShareItemPress';
import sagaShareNowSaga from '@metafox/share/sagas/shareNow';
import shareOnFriendProfileSaga from '@metafox/share/sagas/shareOnFriendProfile';
import shareOnGroupProfileSaga from '@metafox/share/sagas/shareOnGroupProfile';
import shareOnPageProfileSaga from '@metafox/share/sagas/shareOnPageProfile';
import shareToNewFeedSaga from '@metafox/share/sagas/shareToNewsFeed';
import sagaGiftPointsSaga from '@metafox/activity-point/sagas/giftPoints';
import activitypointSagaManagePointSaga from '@metafox/activity-point/sagas/managePoint';
import subscriptionInvoiceSagaPaymentItemSaga from '@metafox/subscription/sagas/actionInvoiceItem';
import subscriptionInvoiceSagaCancelItemSaga from '@metafox/subscription/sagas/cancelItem';
import subscriptionInvoiceSagaChangeItemSaga from '@metafox/subscription/sagas/changeInvoice';
import subscriptionPackageSagaPaymentItemSaga from '@metafox/subscription/sagas/paymentPackageItem';
import subscriptionSagaPresentDialogPackagesSaga from '@metafox/subscription/sagas/presentDialogPackages';
import videoSagaApproveAlbumItemSaga from '@metafox/video/sagas/approveAlbumItem';
import videoSagaCountViewVideoSaga from '@metafox/video/sagas/countViewVideo';
import updatedVideoSaga from '@metafox/video/sagas/updatedVideo';
import marketplaceInvoiceSagaPaymentItemSaga from '@metafox/marketplace/sagas/actionInvoiceItem';
import addNewListingSaga from '@metafox/marketplace/sagas/addNewListing';
import marketplaceInvoiceSagaChangeItemSaga from '@metafox/marketplace/sagas/changeInvoice';
import marketplaceManageInviteSaga from '@metafox/marketplace/sagas/manageInvite';
import marketplaceSagaPaymentItemSaga from '@metafox/marketplace/sagas/paymentItem';
import marketplaceSagaReopenItemSaga from '@metafox/marketplace/sagas/reopenItem';
import updatedMarketplaceSaga from '@metafox/marketplace/sagas/updatedMarketplace';
import addQuizSaga from '@metafox/quiz/sagas/addQuiz';
import quizSagaApprovePendingQuizSaga from '@metafox/quiz/sagas/approveQuiz';
import quizSagaSubmitQuizSaga from '@metafox/quiz/sagas/submitQuiz';
import updatedQuizSaga from '@metafox/quiz/sagas/updatedQuiz';
import chatSagaBootstrapSaga from '@metafox/chat/sagas/bootstrap';
import chatSagaChatRoomSaga from '@metafox/chat/sagas/chatRoom';
import chatSagaComposerSaga from '@metafox/chat/sagas/composer';
import chatSagaMessageSaga from '@metafox/chat/sagas/message';
import chatSagaNotificationsSaga from '@metafox/chat/sagas/notifications';
import chatSagaRoomSaga from '@metafox/chat/sagas/room';
import musicSagaAddToListSaga from '@metafox/music/sagas/addToList';
import musicSagaDownloadItemSaga from '@metafox/music/sagas/download';
import musicSagaFetchItemSaga from '@metafox/music/sagas/fetchItem';
import updateSongsSaga from '@metafox/music/sagas/updatedSongs';
import musicSagaUpdateTotalPlaySaga from '@metafox/music/sagas/updateTotalPlayItem';
import advertiseSagaAdvertiseItemSaga from '@metafox/advertise/sagas/advertiseItem';
import advertiseSagaInvoiceItemSaga from '@metafox/advertise/sagas/invoiceItem';
import advertiseSagaSponsorItemSaga from '@metafox/advertise/sagas/sponsorItem';
import advertiseSagaSponsorshipStatisticSaga from '@metafox/advertise/sagas/sponsorshipStatistic';
import advertiseSagaUpdatedItemSaga from '@metafox/advertise/sagas/updatedItem';
import paymentApplepaySaga from '@metafox/applepay/sagas/applepay';
import paymentGooglepaySaga from '@metafox/googlepay/sagas/googlepay';
import ewalletSagaWithdrawalRequestSaga from '@metafox/emoney/sagas/withdrawalRequest';
import inviteSaga from '@metafox/invite/saga/invite';
import inviteSagaUpdatedItemSaga from '@metafox/invite/saga/updatedItem'; 
   const sagas = [
  coreSagaHandleActionFeedbackSaga,
  CoreRequestSaga,
  navigateSaga,
  userPreferenceSaga,
  metafoxDialogSaga,
  metafoxIntlSaga,
  sagaReloadEntitySaga,
  abortControllerSaga,
  coreSagaApproveItemSaga,
  coreChangeLanguageSaga,
  coreChooseThemeSaga,
  sagaCoreCloseDialogSaga,
  coreActionMenuSagaSaga,
  coreSagaCodeGeneratorSaga,
  sagaCoreComingSoonSaga,
  sagaCoreRefreshTokenSaga,
  sagaCoreSettingSaga,
  sagaCoreStatusSaga,
  captchaTokenSaga,
  captchaImageTokenSaga,
  captchaImageDialogSaga,
  installFolderSaga,
  layoutBackendSagaSaga,
  licenseRecheckSaga,
  menuClickedSaga,
  sagaMultiStepFormSaga,
  normalizeSaga,
  corePageMetaSaga,
  coreFetchPreviewPhotoSaga,
  requestActionSaga,
  rowDataGridSaga,
  coreTranslateLanguageSaga,
  coreFileUploadSaga,
  coreCopyLinkSaga,
  coreDeleteItemSaga,
  coreDownloadItemSaga,
  coreEditFeedItemSaga,
  coreEditItemSaga,
  coreEditItemLocalSaga,
  coreFeatureItemSaga,
  coreFetchDetailSagaSaga,
  coreFormSearchSubmitSaga,
  coreFormSubmitSaga,
  coreGetStaticsSaga,
  corePaginationSagaSaga,
  corePresentAppMenuSaga,
  corePresentItemMenuSaga,
  coreRedirectToSaga,
  coreRefreshItemSaga,
  coreRegisterFCMSaga,
  coreShowReportDialogSagaSaga,
  coreSponsorItemSaga,
  coreSponsorItemInFeedSaga,
  coreSubmitActionSaga,
  installSaga,
  settingsAccountSettingsSaga,
  sagaUserBlockItemSaga,
  userBootstrapSaga,
  userDeclineUserSaga,
  userEditProfileSaga,
  sagaEditProfileCoverSaga,
  userSagaEditProfileHeaderAvatarSaga,
  settingsEmailNotificationSettingsSaga,
  sagaUserForgotPasswordSaga,
  sagaFriendRequestSaga,
  mailInActiveNavigateSaga,
  settingsInvisibleSettingsSaga,
  shortcutUpdateItemSaga,
  userAuthenticatorMfaSaga,
  settingsNotificationSettingsSaga,
  userSagaFriendRequestSaga,
  userSagaShowDialogLoginSaga,
  settingsProfileMenuSaga,
  settingsProfilePrivacySaga,
  userRegisterSaga,
  sagaResendVerifySaga,
  settingsReviewPostsSaga,
  settingsSharingItemPrivacySaga,
  settingsSmsNotificationSettingsSaga,
  userVerifySaga,
  userLoginSaga,
  userLoginByTokenSaga,
  userLogoutSaga,
  sagaReportItemSaga,
  sagaReportToOwnerSaga,
  notificationSaga,
  addPollSaga,
  pollSagaSubmitPollSaga,
  updatedPollSaga,
  sagaPagesClaimPageSaga,
  sagaPageFollowSaga,
  friendSagaPageSuggestionsSaga,
  sagaPagesManagePageSaga,
  pageSagaGetMemberSaga,
  sagaPageMenuSaga,
  sagaPagePrivacySaga,
  updatedPagesSaga,
  sagaPagesReassignOwnerSaga,
  sagaRequestMembershipSaga,
  sagaPageSearchInPageSaga,
  corePhotoQuickAddToAlbumSaga,
  photoSagaAndroidSupportChoosePhotoSaga,
  photoSagaApproveAlbumItemSaga,
  photoSagaDeletePhotoSaga,
  photoSagaOpenPhotoViewSaga,
  photoSagaPhotoTagsSaga,
  updatedPhotoSaga,
  updatedPhotoAlbumSaga,
  updatedPhotoSetSaga,
  albumFormSubmitSaga,
  photoAlbum_detailFormSubmitSaga,
  photoFormSubmitSaga,
  photoSagaDownloadItemSaga,
  photoPaginationSagaSaga,
  sagaSaveditemsGetCollectionItemSaga,
  sagaSaveditemsMarkAsOpenedSaga,
  saveSaveItemSaga,
  saveSaveListSaga,
  searchRecentSearchSaga,
  searchSuggestionsSaga,
  stickerSagaStickerSaga,
  reactionBootstrapSaga,
  reactionReactionItemSaga,
  reactionShowPeopleWhoReactThisItemSaga,
  groupSagaAnnouncementSaga,
  groupSagaGenerateLinkInviteSaga,
  friendSagaGroupSuggestionsSaga,
  groupSagaGetMemberSaga,
  groupSagaBlockMemberSaga,
  sagaGroupFollowSaga,
  sagaGroupInvitationsSaga,
  sagaGroupMenuSaga,
  sagaGroupModerationRightsSaga,
  groupSagaMuteMemberSaga,
  sagaGroupPendingRequestSaga,
  sagaGroupPrivacySaga,
  sagaGroupReportedContentSaga,
  sagaGroupRuleSaga,
  sagaGroupMembershipQuestionSaga,
  sagaGroupMyPendingManageSaga,
  sagaGroupPendingPostSaga,
  updateGroupsSaga,
  sagaGroupUpdateInfoSaga,
  sagaGroupManagerGroupSaga,
  groupSagaPresentMutualFriendsSaga,
  sagaGroupSearchSaga,
  friendRequestSaga,
  friendSaga,
  friendSagaFriendSuggestionsSaga,
  friendSagaSuggestionsSaga,
  friendEditListSaga,
  friendSagaFriendPickerSaga,
  friendSagaPresentFriendsSaga,
  friendSagaPresentMutualFriendsSaga,
  forumSagaApproveItemSaga,
  forumThreadSagaCloseItemSaga,
  forumThreadSagaCopyItemSaga,
  forumPostSagaEditItemSaga,
  forumThreadSagaMergeItemSaga,
  forumThreadSagaMoveThreadSaga,
  forumPostSagaQuotePostSaga,
  forumThreadSagaStickItemSaga,
  forumThreadSagaSubscribeItemSaga,
  forumThreadSagaUpdatedItemSaga,
  eventSagaExportItemSaga,
  eventManageInviteSaga,
  eventRsvpSaga,
  updatedEventSaga,
  eventManageGuestSaga,
  eventManageHostInviteSaga,
  commentCaptchaProcessSaga,
  commentCommentComposerSaga,
  commentSagaDeleteCommentSaga,
  commentSagaEditCommentSaga,
  commentGetUserCommentSaga,
  commentSagaHideCommentSaga,
  commentShowHistoryDialogSaga,
  commentOnPressedCommentActButtonSaga,
  commentOnPressedReplyActButtonSaga,
  commentRemovePreviewLinkSaga,
  commentViewMoreCommentsSaga,
  commentPaginationSagaSaga,
  commentToggleItemCommentsSaga,
  blogSagaPublishItemSaga,
  blogSagaUpdatedItemSaga,
  bgstatusBootstrapSaga,
  announcementGetAnnouncementListSaga,
  sagaFeedCheckNewFeedSaga,
  feedHideAllInFeedSaga,
  sagaUserManageHiddenSaga,
  sagaFeedPagingRefreshSaga,
  sagaFeedPendingPostSaga,
  pinFeedSaga,
  coreRemoveFeedSaga,
  feedSnoozeInFeedSaga,
  sagaFeedSortFeedSaga,
  feedSagaStatusComposerSaga,
  coreViewEditHistorySaga,
  coreUpdateFeedItemSaga,
  coreUpdateFeedScheduleSaga,
  feedHideFeedItemSaga,
  feedRemoveTaggedFriendSaga,
  feedSagaScheduleFeedSaga,
  coreUpdatePrivacyFeedItemSaga,
  shareOnShareItemPressSaga,
  sagaShareNowSaga,
  shareOnFriendProfileSaga,
  shareOnGroupProfileSaga,
  shareOnPageProfileSaga,
  shareToNewFeedSaga,
  sagaGiftPointsSaga,
  activitypointSagaManagePointSaga,
  subscriptionInvoiceSagaPaymentItemSaga,
  subscriptionInvoiceSagaCancelItemSaga,
  subscriptionInvoiceSagaChangeItemSaga,
  subscriptionPackageSagaPaymentItemSaga,
  subscriptionSagaPresentDialogPackagesSaga,
  videoSagaApproveAlbumItemSaga,
  videoSagaCountViewVideoSaga,
  updatedVideoSaga,
  marketplaceInvoiceSagaPaymentItemSaga,
  addNewListingSaga,
  marketplaceInvoiceSagaChangeItemSaga,
  marketplaceManageInviteSaga,
  marketplaceSagaPaymentItemSaga,
  marketplaceSagaReopenItemSaga,
  updatedMarketplaceSaga,
  addQuizSaga,
  quizSagaApprovePendingQuizSaga,
  quizSagaSubmitQuizSaga,
  updatedQuizSaga,
  chatSagaBootstrapSaga,
  chatSagaChatRoomSaga,
  chatSagaComposerSaga,
  chatSagaMessageSaga,
  chatSagaNotificationsSaga,
  chatSagaRoomSaga,
  musicSagaAddToListSaga,
  musicSagaDownloadItemSaga,
  musicSagaFetchItemSaga,
  updateSongsSaga,
  musicSagaUpdateTotalPlaySaga,
  advertiseSagaAdvertiseItemSaga,
  advertiseSagaInvoiceItemSaga,
  advertiseSagaSponsorItemSaga,
  advertiseSagaSponsorshipStatisticSaga,
  advertiseSagaUpdatedItemSaga,
  paymentApplepaySaga,
  paymentGooglepaySaga,
  ewalletSagaWithdrawalRequestSaga,
  inviteSaga,
  inviteSagaUpdatedItemSaga
];
  import ActionsReducer from '@metafox/framework/reducers/action';
import AppMenusReducer from '@metafox/framework/reducers/appMenus';
import bootstrapReducer from '@metafox/framework/reducers/bootstrap';
import FormsReducer from '@metafox/framework/reducers/form';
import linkReducer from '@metafox/framework/reducers/link';
import pageMetaReducer from '@metafox/framework/reducers/pageMeta';
import ResourceMenusReducer from '@metafox/framework/reducers/resourceMenus';
import formSchemasReducer from '@metafox/form/reducers/formSchemas';
import formValuesReducer from '@metafox/form/reducers/formValues';
import intlReducer from '@metafox/intl/reducers/intl';
import admincpReducer from '@metafox/admincp/reducers/index';
import attachmentReducer from '@metafox/core/reducers/attachment';
import coreReducer from '@metafox/core/reducers/index';
import paginationReducer from '@metafox/core/reducers/pagination';
import sessionReducer from '@metafox/core/reducers/session';
import userPreferenceReducer from '@metafox/core/reducers/userPreference';
import appReducer from '@metafox/app/reducers/index';
import userReducer from '@metafox/user/reducers/index';
import reportReducer from '@metafox/report/reducers/index';
import notificationReducer from '@metafox/notification/reducers/index';
import staticPageReducer from '@metafox/static-page/reducers/index';
import pollReducer from '@metafox/poll/reducers/index';
import pageReducer from '@metafox/pages/reducers/index';
import photoReducer from '@metafox/photo/reducers/index';
import savedReducer from '@metafox/saved/reducers/index';
import searchReducer from '@metafox/search/reducers/index';
import stickerReducer from '@metafox/sticker/reducers/index';
import preactionReducer from '@metafox/reaction/reducers/index';
import groupReducer from '@metafox/group/reducers/index';
import friendReducer from '@metafox/friend/reducers/index';
import forumReducer from '@metafox/forum/reducers/index';
import eventReducer from '@metafox/event/reducers/index';
import commentReducer from '@metafox/comment/reducers/index';
import blogReducer from '@metafox/blog/reducers/index';
import backgroundStatusReducer from '@metafox/bgstatus/reducers/index';
import announcementReducer from '@metafox/announcement/reducers/index';
import feedReducer from '@metafox/feed/reducers/index';
import shareReducer from '@metafox/share/reducers/index';
import activitypointReducer from '@metafox/activity-point/reducers/index';
import subscriptionReducer from '@metafox/subscription/reducers/index';
import videoReducer from '@metafox/video/reducers/index';
import marketplaceReducer from '@metafox/marketplace/reducers/index';
import quizReducer from '@metafox/quiz/reducers/index';
import chatReducer from '@metafox/chat/reducers/index';
import musicReducer from '@metafox/music/reducers/index';
import advertiseReducer from '@metafox/advertise/reducers/index';
import ewalletReducer from '@metafox/emoney/reducers/index';
import inviteReducer from '@metafox/invite/reducers/index'; 

// export 
export const reducers = {
  "_actions": ActionsReducer,
  "_appMenus": AppMenusReducer,
  "bootstrap": bootstrapReducer,
  "_forms": FormsReducer,
  "link": linkReducer,
  "pageMeta": pageMetaReducer,
  "_resourceMenus": ResourceMenusReducer,
  "formSchemas": formSchemasReducer,
  "formValues": formValuesReducer,
  "intl": intlReducer,
  "admincp": admincpReducer,
  "attachment": attachmentReducer,
  "core": coreReducer,
  "pagination": paginationReducer,
  "session": sessionReducer,
  "userPreference": userPreferenceReducer,
  "app": appReducer,
  "user": userReducer,
  "report": reportReducer,
  "notification": notificationReducer,
  "static-page": staticPageReducer,
  "poll": pollReducer,
  "page": pageReducer,
  "photo": photoReducer,
  "saved": savedReducer,
  "search": searchReducer,
  "sticker": stickerReducer,
  "preaction": preactionReducer,
  "group": groupReducer,
  "friend": friendReducer,
  "forum": forumReducer,
  "event": eventReducer,
  "comment": commentReducer,
  "blog": blogReducer,
  "background-status": backgroundStatusReducer,
  "announcement": announcementReducer,
  "feed": feedReducer,
  "share": shareReducer,
  "activitypoint": activitypointReducer,
  "subscription": subscriptionReducer,
  "video": videoReducer,
  "marketplace": marketplaceReducer,
  "quiz": quizReducer,
  "chat": chatReducer,
  "music": musicReducer,
  "advertise": advertiseReducer,
  "ewallet": ewalletReducer,
  "invite": inviteReducer
};
  export default function injector(config: any) {
    config.reducers=reducers;
    config.sagas=sagas;
}
  
