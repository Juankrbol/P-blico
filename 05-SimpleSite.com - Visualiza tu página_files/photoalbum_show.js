var _thumbImagePreviewTemplate = '\
	<div id="thumbImageZoom" class="thumbImageZoom">\
		<div class="thumbImageZoomHolder"><a class="thumbImagePreview" href="#"></a></div>\
		<p class="thumbImageZoomDesc">Lorem ipsum nec suas constituam comprehensam te, euismod nostrum consulatu eu sea... <a href="#">more info</a></p>\
		<div class="thumbImageZoomBottom">\
			<span id="thumbImageZoomCommentsCount" class="thumbImageZoomCommentsCount">0</span><span id="thumbImageZoomLikesCount" class="thumbImageZoomLikesCount">0</span><a href="#like" id="thumbImageZoomLikeButton" class="thumbImageZoomLikeButton">_like_</a>\
		</div>\
	</div>\
	';


var PHOTOALBUM_VIEW = {

	IsCommentsEnabled: false,
	MoreLinkText: '',

	InitModule: function() {
		$('body').append(_thumbImagePreviewTemplate);

		this.IsCommentsEnabled = $('.imageCommentEnable:first').text() == '1' ? true : false;
		this.MoreLinkText = $('span.lblThumbImageMoreLink').html();

		$('#thumbImageZoomLikeButton').text($('span.lblThumbImageLikeLink').text());

		if (!this.IsCommentsEnabled) {
			$('.thumbImageZoomBottom').children().css('visibility', 'hidden');
		}

		var albumViewType = '',
			$albumView = $('.albumViewType');

		switch (true) {
			case $albumView.hasClass('albumViewClassic'):
				albumViewType = 'VIEW_CLASSIC';
				break;

			case $albumView.hasClass('albumViewCollage'):
				albumViewType = 'VIEW_COLLAGE';
				break;

			case $albumView.hasClass('albumViewSquare'):
				albumViewType = 'VIEW_SQUARE';
				break;

			case $albumView.hasClass('albumViewExhibition'):
				albumViewType = 'VIEW_EXHIBITION';
				break;

			case $albumView.hasClass('albumViewCompact'):
				albumViewType = 'VIEW_COMPACT';
				break;
		}

		if (this[albumViewType]) this[albumViewType].Init();

		$('#thumbImageZoomLikeButton').bind('click', function() {
			var pageId = $('.page_id').val(),
				pageItemId = $("#zoomImagePreview").attr("imageid");

			var imageLikesCount = parseInt($('#thumbImageZoomLikesCount').text()) + 1;

			var requestData = {
				PageId: pageId,
				PageItemId: pageItemId,
				Action: 'PageLike'
			}

			var postUrl = $('.post_url').val();

			$.ajax({
				url: postUrl,
				type: 'post',
				dataType: 'json',
				data: requestData,
				success: function(responseData) {
					if (responseData.status == 'Succeeded') {
						if (typeof COMMENT != 'undefined' && !!COMMENT.SetItemLiked) {
							COMMENT.SetItemLiked(pageItemId);
						}
						$('#thumbImageZoomLikeButton').hide();
						$('#thumbImageZoomLikesCount').text(imageLikesCount);
						$('img.thumbImage[imageid=' + pageItemId + ']').closest('.thumbImageHolder').find('.lblThumbImageLikes').text(imageLikesCount);
					}
					else {
						alert(responseData.status);
					}
				},
				error: function() {
					alert($('.callbackfailure').val());
				}
			});

			return false;
		});
	},

	AddImageDescEllipses: function(imageDesc, imageUrl) {
		if (!$.trim(imageDesc).length) {
			return '';
		}

		var contentHeight = 48;

		$('#tempImageDesc').remove();
		var $tempDescContainer = $('<div>').attr('id', 'tempImageDesc').addClass('tempImageDesc').html(imageDesc).appendTo('body');

		if ($tempDescContainer.height() < contentHeight) {
			return imageDesc;
		}
		else {
			var imageDescViewMore = '... <a href="' + imageUrl + '">' + this.MoreLinkText + '</a>';
			imageDesc = imageDesc.split(' ');
			var imageDescStr = '';

			for (var i = 0, max = imageDesc.length; i < max; i++) {
				imageDescStr += imageDesc[i] + ' ';
				$tempDescContainer.html(imageDescStr + imageDescViewMore);

				if ($tempDescContainer.height() >= contentHeight) {
					imageDescStr = imageDescStr + imageDesc[i + 1];
					break;
				}
			}

			return imageDescStr + imageDescViewMore;
		}
	}

};

// ----------------------------------------------
// Initializing album view VIEW_CLASSIC
// ----------------------------------------------
PHOTOALBUM_VIEW.VIEW_CLASSIC = function() {
	var $thumbImageZoom = null,
		_thumbImageZoomWidth = 150,
		_thumbImageZoomSpeed = 0;

	var initView = function() {
		$thumbImageZoom = $('#thumbImageZoom');
		if ($.browser.msie && parseInt($.browser.version) <= 6) {
			$thumbImageZoom.addClass('thumbImageZoomRoundedIE6');
			$thumbImageZoom.find('img.thumbImageZoomBottomIcon').css({
				width: 17,
				height: 16
			});
		}
		else {
			$thumbImageZoom.addClass('thumbImageZoomRounded');
		}

		$('img.thumbImage').each(function() {
			var $thumbImage = $(this),
				thumbImageSrc = $thumbImage.attr('orgsrc'),
				thumbImageWidth = $thumbImage.attr('owidth'),
				thumbImageHeight = $thumbImage.attr('oheight');

			var maxImageWidth = $.browser.msie ? 112 : 114,
				maxImageHeight = $.browser.msie ? 112 : 114;

			if (thumbImageWidth > maxImageWidth) {
				thumbImageHeight = Math.ceil((thumbImageHeight / thumbImageWidth) * maxImageWidth);
				thumbImageWidth = maxImageWidth;
			}
			if (thumbImageHeight > maxImageHeight) {
				thumbImageWidth = Math.ceil((thumbImageWidth / thumbImageHeight) * maxImageHeight);
				thumbImageHeight = maxImageHeight;
			}

			$thumbImage.attr({
				src: thumbImageSrc,
				width: thumbImageWidth,
				orgwidth: thumbImageWidth,
				orgheight: thumbImageHeight
			});
		});

		attachThumbImageEvents();
	}

	/* image manipulations */
	var _isAnimationStarted = false;
	var zoomInTimeout = null;

	var zoomInImagePreview = function($thumbImage) {
		if ($thumbImageZoom.is(':animated')) { return false; }

		_isAnimationStarted = true;

		var $thumbImageHolder = $thumbImage.closest('.thumbImageHolder');

		var thumbImageWidth = $thumbImage.width(),
			thumbImageHeight = $thumbImage.height(),
			thumbImageLeft = $thumbImage.offset().left - 17,
			thumbImageTop = $thumbImage.offset().top - 17;

		var thumbImageId = $thumbImage.attr('imageid'),
			thumbImageOrgWidth = $thumbImage.attr('owidth'),
			thumbImageOrgHeight = $thumbImage.attr('oheight');

		var isPreviewImageLiked = null;
		if (typeof COMMENT != 'undefined' && !!COMMENT.GetItemLiked) {
			isPreviewImageLiked = !!COMMENT.GetItemLiked(thumbImageId);
		}

		var imagePreviewLeft = thumbImageLeft - Math.round((_thumbImageZoomWidth - thumbImageWidth) / 2),
			imagePreviewTop = thumbImageTop - Math.round((thumbImageOrgHeight - thumbImageHeight) / 2);


		var zoomImagePreviewStyles = $.browser.msie ? { 'width': thumbImageOrgWidth} : { 'max-width': thumbImageOrgWidth };

		var thumbImageUrl = $thumbImage.closest('a').attr('href');
		var thumbImageDesc = PHOTOALBUM_VIEW.AddImageDescEllipses($thumbImageHolder.find('.lblThumbImageDesc').html(), thumbImageUrl);
		var thumbImageDescClassName = thumbImageDesc.length ? '' : 'thumbImageZoomDescEmpty';

		var thumbImageCommentsCount = $thumbImageHolder.find('.lblThumbImageComments').text();
		var thumbImageLikesCount = $thumbImageHolder.find('.lblThumbImageLikes').text();

		$thumbImageZoom
			.css({
				display: 'block',
				left: thumbImageLeft,
				top: thumbImageTop,
				width: thumbImageWidth
			})
			.find('div.thumbImageZoomHolder').css(zoomImagePreviewStyles).end()
			.find('a.thumbImagePreview').attr('href', thumbImageUrl).empty().append('<img id="zoomImagePreview" imageid="' + thumbImageId + '" src="' + $thumbImage.attr('src') + '" width="100%" />').end()
			.find('p.thumbImageZoomDesc').hide().end()
			.stop()
			.animate({
				left: imagePreviewLeft,
				top: imagePreviewTop,
				width: _thumbImageZoomWidth
			}, {
				duration: _thumbImageZoomSpeed,
				complete: function() {
					$(this).css('overflow', 'visible')
						.find('p.thumbImageZoomDesc')
							.removeClass('thumbImageZoomDescEmpty').addClass(thumbImageDescClassName).html(thumbImageDesc).show();

					$('#thumbImageZoomCommentsCount').text(thumbImageCommentsCount == '' ? 0 : thumbImageCommentsCount);
					$('#thumbImageZoomLikesCount').text(thumbImageLikesCount == '' ? 0 : thumbImageLikesCount);
					$('#thumbImageZoomLikeButton').show();

					if (isPreviewImageLiked) {
						$('#thumbImageZoomLikeButton').hide();
					}
				}
			});

		resetImageSize($thumbImage);
	}

	var resetImageSize = function($thumbImage) {
		_isAnimationStarted = false;

		var thumbImageWidth = parseInt($thumbImage.attr('orgwidth')),
			thumbImageHeight = parseInt($thumbImage.attr('orgheight'));

		$thumbImage.attr({
			width: thumbImageWidth
		});

		if (zoomInTimeout) {
			clearTimeout(zoomInTimeout);
		}
	}

	var attachThumbImageEvents = function() {
		$('img.thumbImage')
			.mouseenter(function() {
				var $thumbImage = $(this);

				var thumbImageWidth = $thumbImage.width(),
					thumbImageHeight = $thumbImage.height(),
					thumbImageResizedHeight = thumbImageHeight + Math.ceil(thumbImageHeight * 0.02),
					thumbImageResizedWidth = thumbImageWidth + Math.ceil(thumbImageWidth * 0.02);

				$thumbImage.attr({
					width: thumbImageResizedWidth
				});

				zoomInTimeout = setTimeout(function() {
					clearTimeout(zoomInTimeout);
					zoomInImagePreview($thumbImage);
				}, 300);
			})
			.mouseleave(function() {
				if (!_isAnimationStarted) {
					var $thumbImage = $(this);
					resetImageSize($thumbImage);
				}
			});

		$thumbImageZoom.mouseleave(function() {
			$(this).stop().hide();
		});
	}

	return {
		Init: initView
	}
} ();



// ----------------------------------------------
// Initializing album view VIEW_COLLAGE
// ----------------------------------------------
PHOTOALBUM_VIEW.VIEW_COLLAGE = function() {
	var _imageRowWidth = 0;
	var _imagesWidthOnRow = 0;
	var _imagesCountOnRow = 0;
	var _totalImagesCount = 0;
	var _thumbImageHolderHeight = 120;

	var $thumbImageZoom = '',
		_thumbImageZoomWidth = 150,
		_thumbImageZoomSpeed = 0,
		_thumbImageMargin = 8;

	var initView = function() {
		var $zoomBottom = $("div.thumbImageZoomBottom"),
			$zoomBottomChildren = $zoomBottom.children(),
			zoomBottomInnerHTML = '<div class="thumbImageZoomBottomInner"></div>';
		
		_totalImagesCount = $('div.thumbImageHolder').length;
		$thumbImageZoom = $('#thumbImageZoom');
		
		if ($.browser.msie && parseInt($.browser.version) <= 6) {
			$thumbImageZoom.addClass('thumbImageZoomCollageIE6');
			$thumbImageZoom.find('img.thumbImageZoomBottomIcon').css({
				width: 17,
				height: 16
			});
		}
		else {
			$thumbImageZoom.addClass('thumbImageZoomCollage');
		}
		
		_imageRowWidth = $('div.albumViewCollage').width() - 1;
		
		$thumbImageZoom.children().wrapAll('<div class="thumbImageZoomCollageInner"></div>');
		
		if ( $zoomBottomChildren.length ) {
			$zoomBottomChildren.wrapAll(zoomBottomInnerHTML);
		}
		else {
			$zoomBottom.append(zoomBottomInnerHTML);
		}

		$('img.thumbImage').each(function(i, thumbImage) {
			var $thumbImage = $(thumbImage),
				thumbImageSrc = $thumbImage.attr('orgsrc'),
				thumbImageWidth = $thumbImage.attr('owidth'),
				thumbImageHeight = $thumbImage.attr('oheight');

			var maxImageWidth = 120,
				maxImageHeight = 120;

			thumbImageWidth = Math.ceil((thumbImageWidth / thumbImageHeight) * maxImageHeight);
			thumbImageHeight = maxImageHeight;

			$thumbImage.attr({
				src: thumbImageSrc,
				width: thumbImageWidth,
				orgwidth: thumbImageWidth,
				orgheight: thumbImageHeight
			}).closest('.thumbImageHolder').css({
				width: thumbImageWidth,
				marginRight: _thumbImageMargin,
				marginBottom: _thumbImageMargin
			}).find('a').css({
				position: 'absolute',
				top: 0,
				left: 0
			});
		});

		arrangeThumbImages();
	}

	var arrangeThumbImages = function() {
		var thumbImageTotalWidthOnRow = 0;

		$('div.thumbImageHolder').each(function(i, thumbImageHolder) {
			var $thumbImageHolder = $(thumbImageHolder);

			var $thumbImage = $thumbImageHolder.find('.thumbImage'),
				thumbImageWidth = $thumbImage.width(),
				thumbImageHeight = $thumbImage.height();

			_imagesWidthOnRow += (thumbImageWidth + _thumbImageMargin);
			thumbImageTotalWidthOnRow += thumbImageWidth;

			if (_imagesWidthOnRow >= _imageRowWidth) {
				var $prevAndSelfThumbsHolder = $thumbImageHolder.prevAll().andSelf().not('.arranged').addClass('arranged');

				var totalScaleDownWidth = _imagesWidthOnRow - _imageRowWidth,
					eachScaleDownWidth = totalScaleDownWidth / $prevAndSelfThumbsHolder.length;

				$.each($prevAndSelfThumbsHolder, function() {
					var $thumbHolder = $(this),
						thumbHolderWidth = $thumbHolder.width();

					var scaleDownWidth = totalScaleDownWidth * thumbHolderWidth / thumbImageTotalWidthOnRow,
						scaledWidth = thumbHolderWidth - scaleDownWidth;

					$thumbHolder.width(scaledWidth).find('a').css({
						width: scaledWidth,
						height: _thumbImageHolderHeight,
						clip: 'rect(0 ' + scaledWidth + 'px ' + _thumbImageHolderHeight + 'px 0)'
					}).find('.thumbImage').attr({
						scaledWidth: scaledWidth,
						scaledHeight: _thumbImageHolderHeight
					}).css('margin-left', -(scaleDownWidth / 2));
				});

				_imagesWidthOnRow = 0;
				thumbImageTotalWidthOnRow = 0;
			}
		});
		
		$('div.thumbImageHolder:not(.arranged)').find('.thumbImage').attr({
			scaledWidth: function(){ return $(this).width(); },
			scaledHeight: _thumbImageHolderHeight
		}).end().addClass('arranged');

		attachThumbImageEvents();
	}

	/* image manipulations */
	var _isAnimationStarted = false;
	var zoomInTimeout = null;

	var zoomInImagePreview = function($thumbImage) {
		if ($thumbImageZoom.is(':animated')) { return false; }

		_isAnimationStarted = true;

		var $thumbImageHolder = $thumbImage.closest('.thumbImageHolder');

		var thumbImageWidth = $thumbImage.width(),
			thumbImageHeight = $thumbImage.height(),
			thumbImageLeft = $thumbImage.offset().left - 20,
			thumbImageTop = $thumbImage.offset().top - 20;

		var thumbImageId = $thumbImage.attr('imageid'),
			thumbImageOrgWidth = parseInt($thumbImage.attr('orgwidth'), 10)
			thumbImageOrgWidth = thumbImageOrgWidth + Math.ceil(thumbImageOrgWidth * 0.02),
			thumbImageOrgHeight = parseInt($thumbImage.attr('orgheight'), 10),
			thumbImageOrgHeight = thumbImageOrgHeight + Math.ceil(thumbImageOrgHeight * 0.02);
			
		if (thumbImageOrgWidth < 130) {
			thumbImageOrgHeight = 130 * thumbImageOrgHeight / thumbImageOrgWidth;
			thumbImageOrgWidth = 130;
		}
		
		var isPreviewImageLiked = null;
		if (typeof COMMENT != 'undefined' && !!COMMENT.GetItemLiked) {
			isPreviewImageLiked = !!COMMENT.GetItemLiked(thumbImageId);
		}

		var imagePreviewLeft = thumbImageLeft - Math.round((thumbImageOrgWidth - thumbImageWidth) / 2),
			imagePreviewTop = thumbImageTop - Math.round((thumbImageOrgHeight - thumbImageHeight) / 2);

		var thumbImageUrl = $thumbImage.closest('a').attr('href');
		var thumbImageDesc = PHOTOALBUM_VIEW.AddImageDescEllipses($thumbImageHolder.find('.lblThumbImageDesc').html(), thumbImageUrl);
		var thumbImageDescClassName = thumbImageDesc.length ? '' : 'thumbImageZoomDescEmpty';

		var thumbImageCommentsCount = $thumbImageHolder.find('.lblThumbImageComments').text();
		var thumbImageLikesCount = $thumbImageHolder.find('.lblThumbImageLikes').text();

		var zoomImagePreviewStyles = $.browser.msie ? { 'width': thumbImageOrgWidth } : { 'max-width': thumbImageOrgWidth };

		$thumbImageZoom
			.show()
			.find('div.thumbImageZoomHolder').css(zoomImagePreviewStyles).end()
			.find('a.thumbImagePreview').attr('href', thumbImageUrl).empty().append('<img id="zoomImagePreview" imageid="' + thumbImageId + '" src="' + $thumbImage.attr('src') + '" width="100%" />').end()
			.find('p.thumbImageZoomDesc').hide().end()
			.stop()
			.animate({
				left: imagePreviewLeft,
				top: imagePreviewTop,
				width: thumbImageOrgWidth + 20
			}, {
				duration: _thumbImageZoomSpeed,
				complete: function() {
					$(this).css('overflow', 'visible')
						.find('p.thumbImageZoomDesc')
							.removeClass('thumbImageZoomDescEmpty').addClass(thumbImageDescClassName).html(thumbImageDesc).show();

					$('div.thumbImageZoomBottom', $thumbImageZoom).width(thumbImageOrgWidth + 20);
					
					$('#thumbImageZoomCommentsCount').text(thumbImageCommentsCount == '' ? 0 : thumbImageCommentsCount);
					$('#thumbImageZoomLikesCount').text(thumbImageLikesCount == '' ? 0 : thumbImageLikesCount);
					$('#thumbImageZoomLikeButton').show();

					if (isPreviewImageLiked) {
						$('#thumbImageZoomLikeButton').hide();
					}
				}
			});

		resetImageSize($thumbImage);
	}

	var resetImageSize = function($thumbImage) {
		_isAnimationStarted = false;

		var thumbImageWidth = $thumbImage.attr('orgwidth'),
			thumbImageHeight = $thumbImage.attr('orgheight'),
			scaledWidth = $thumbImage.attr('scaledWidth'),
			scaledHeight = $thumbImage.attr('scaledHeight');

		$thumbImage.attr({
			width: thumbImageWidth
		}).parent().css({
			top: 0,
			left: 0,
			width: scaledWidth,
			height: scaledHeight,
			clip: 'rect(0 ' + scaledWidth + 'px ' + scaledHeight + 'px 0)'
		});

		if (zoomInTimeout) {
			clearTimeout(zoomInTimeout);
		}
	}

	var attachThumbImageEvents = function() {
		$('img.thumbImage')
			.mouseenter(function() {
				var $thumbImage = $(this);
				
				var thumbImageWidth = $thumbImage.width(),
					thumbImageHeight = $thumbImage.height(),
					thumbImageResizedHeight = thumbImageHeight + Math.ceil(thumbImageHeight * 0.02),
					thumbImageResizedWidth = thumbImageWidth + Math.ceil(thumbImageWidth * 0.02),
					thumbImageResizeHeight = Math.ceil(thumbImageHeight * 0.02),
					thumbImageResizeWidth = Math.ceil(thumbImageWidth * 0.02);

				var scaledWidth = parseInt($thumbImage.attr('scaledWidth'), 10),
					scaledHeight = parseInt($thumbImage.attr('scaledHeight'), 10),
					scaledResizeWidth = Math.ceil(scaledWidth * 0.02),
					scaledResizeHeight = Math.ceil(scaledHeight * 0.02),
					scaledResizedWidth = scaledWidth + scaledResizeWidth,
					scaledResizedHeight = scaledHeight + scaledResizeHeight;

				$thumbImage.attr({
					width: thumbImageResizedWidth
				}).parent().css({
					top: -(scaledResizeHeight / 2),
					left: -(scaledResizeWidth / 2),
					width: scaledResizedWidth,
					height: scaledResizedHeight,
					clip: 'rect(0 ' + scaledResizedWidth + 'px ' + scaledResizedHeight + 'px 0)'
				});
				
				zoomInTimeout = setTimeout(function() {
					clearTimeout(zoomInTimeout);
					zoomInImagePreview($thumbImage);
				}, 300);
			})
			.mouseleave(function() {
				if (!_isAnimationStarted) {
					var $thumbImage = $(this);
					resetImageSize($thumbImage);
				}
			});

		$thumbImageZoom.mouseleave(function() {
			$(this).stop().hide();
		});

	}

	return {
		Init: initView
	}
} ();


// ----------------------------------------------
// Initializing album view VIEW_SQUARE
// ----------------------------------------------
PHOTOALBUM_VIEW.VIEW_SQUARE = function() {
	var $thumbImageZoom = null,
		_thumbImageZoomWidth = 150,
		_thumbImageZoomSpeed = 0;

	var initView = function() {
		$thumbImageZoom = $('#thumbImageZoom');
		if ($.browser.msie && parseInt($.browser.version) <= 6) {
			$thumbImageZoom.addClass('thumbImageZoomRoundedIE6');
			$thumbImageZoom.find('img.thumbImageZoomBottomIcon').css({
				width: 17,
				height: 16
			});
		}
		else {
			$thumbImageZoom.addClass('thumbImageZoomRounded');
		}

		$('span.thumbImageFrame').append('<img src="../userpages/images/photoalbum/squared_thumb_frame.png" width="100%">').bind("click", function() {
			var navigateUrl = $(this).next("a").attr("href");
			document.location.href = navigateUrl;
		});

		$('img.thumbImage').each(function(i) {
			var $thumbImage = $(this),
				thumbImageSrc = $thumbImage.attr('orgsrc'),
				thumbImageWidth = parseInt($thumbImage.attr('owidth')),
				thumbImageHeight = parseInt($thumbImage.attr('oheight'));

			var thumbImageDims = {};
			if (thumbImageWidth > thumbImageHeight) {
				thumbImageDims.height = '100%';
			}
			else {
				thumbImageDims.width = '100%';
			}

			$thumbImage.attr({
				src: thumbImageSrc,
				orgwidth: thumbImageWidth,
				orgheight: thumbImageHeight
			}).css(thumbImageDims);
		});

		arrangeThumbImages();
	}

	var arrangeThumbImages = function() {
		$('img.thumbImage').wrap('<span class="thumbImageContainer"></span>');
		
		$('.thumbImageHolder:nth-child(5n)').addClass("thumbImageHolderRight");
		$('.thumbImageHolder:nth-child(5n+1)').addClass("thumbImageHolderLeft");

		attachThumbImageEvents();
	}


	/* image manipulations */
	var _isAnimationStarted = false;
	var zoomInTimeout = null;

	var zoomInImagePreview = function($thumbImageFrame) {
		if ($thumbImageZoom.is(':animated')) { return false; }

		_isAnimationStarted = true;

		var $thumbImage = $thumbImageFrame.parent().find('.thumbImage');
		var $thumbImageHolder = $thumbImage.closest('.thumbImageHolder');

		var thumbImageWidth = $thumbImageFrame.width(),
			thumbImageHeight = $thumbImageFrame.height(),
			thumbImageLeft = $thumbImageFrame.offset().left - 20,
			thumbImageTop = $thumbImageFrame.offset().top - 20;

		var thumbImageId = $thumbImage.attr('imageid'),
			thumbImageOrgWidth = $thumbImage.attr('owidth'),
			thumbImageOrgHeight = $thumbImage.attr('oheight');

		var isPreviewImageLiked = null;
		if (typeof COMMENT != 'undefined' && !!COMMENT.GetItemLiked) {
			isPreviewImageLiked = !!COMMENT.GetItemLiked(thumbImageId);
		}

		var imagePreviewLeft = thumbImageLeft - Math.round((_thumbImageZoomWidth - thumbImageWidth) / 2),
			imagePreviewTop = thumbImageTop - Math.round((thumbImageOrgHeight - thumbImageHeight) / 2);

		var thumbImageUrl = $thumbImage.closest('a').attr('href');
		var thumbImageDesc = PHOTOALBUM_VIEW.AddImageDescEllipses($thumbImageHolder.find('.lblThumbImageDesc').html(), thumbImageUrl);
		var thumbImageDescClassName = thumbImageDesc.length ? '' : 'thumbImageZoomDescEmpty';

		var thumbImageCommentsCount = $thumbImageHolder.find('.lblThumbImageComments').text();
		var thumbImageLikesCount = $thumbImageHolder.find('.lblThumbImageLikes').text();

		var zoomImagePreviewStyles = $.browser.msie ? { 'width': thumbImageOrgWidth } : { 'max-width': thumbImageOrgWidth };

		$thumbImageZoom
			.css({
				display: 'block',
				left: thumbImageLeft,
				top: thumbImageTop,
				width: thumbImageWidth
			})
			.find('div.thumbImageZoomHolder').css(zoomImagePreviewStyles).end()
			.find('a.thumbImagePreview').attr('href', thumbImageUrl).empty().append('<img id="zoomImagePreview" imageid="' + thumbImageId + '" src="' + $thumbImage.attr('src') + '" width="100%" />').end()
			.find('p.thumbImageZoomDesc').hide().end()
			.stop()
			.animate({
				left: imagePreviewLeft,
				top: imagePreviewTop,
				width: _thumbImageZoomWidth
			}, {
				duration: _thumbImageZoomSpeed,
				complete: function() {
					$(this).css('overflow', 'visible')
						.find('p.thumbImageZoomDesc')
							.removeClass('thumbImageZoomDescEmpty').addClass(thumbImageDescClassName).html(thumbImageDesc).show();

					$('#thumbImageZoomCommentsCount').text(thumbImageCommentsCount == '' ? 0 : thumbImageCommentsCount);
					$('#thumbImageZoomLikesCount').text(thumbImageLikesCount == '' ? 0 : thumbImageLikesCount);
					$('#thumbImageZoomLikeButton').show();

					if (isPreviewImageLiked) {
						$('#thumbImageZoomLikeButton').hide();
					}
				}
			});

		resetImageSize($thumbImageFrame);
	}

	var resetImageSize = function($thumbImageFrame) {
		_isAnimationStarted = false;

		var $thumbImageContainer = $thumbImageFrame.parent().find('.thumbImageContainer');

		$thumbImageFrame.css({
			top: 0,
			left: 0,
			width: 105
		});
		$thumbImageContainer.css({
			top: 5,
			left: 5,
			width: 95,
			height: 95
		});
		
		if ($.browser.msie && $.browser.version < 7) {
			var $thumbImageFrameImage = $thumbImageFrame.find("img");
			var filter = $thumbImageFrameImage.attr("style");
			filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+105+"$2");
			filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+105+"$2");
			filter = filter.replace(/'scale'/ig, "'crop'");
			$thumbImageFrameImage.attr("style", filter);
		}

		if (zoomInTimeout) {
			clearTimeout(zoomInTimeout);
		}
	}

	var attachThumbImageEvents = function() {
		$('span.thumbImageFrame')
			.mouseenter(function() {

				var $thumbImageFrame = $(this),
					$thumbImageContainer = $thumbImageFrame.parent().find('.thumbImageContainer');

				var thumbFrameWidth = $thumbImageContainer.width(),
					thumbFrameHeight = $thumbImageContainer.height(),
					thumbImageResizedWidth = thumbFrameWidth + Math.ceil(thumbFrameWidth * 0.02),
					thumbImageResizedHeight = thumbFrameHeight + Math.ceil(thumbFrameHeight * 0.02),
					thumbImageResizedLeft = parseInt($thumbImageContainer.css('left')) - Math.ceil((thumbImageResizedHeight - thumbFrameHeight) / 2),
					thumbImageResizedTop = parseInt($thumbImageContainer.css('top')) - Math.ceil((thumbImageResizedHeight - thumbFrameHeight) / 2);

				$thumbImageFrame.css({
					top: -2,
					left: -2,
					width: 109
				});
				$thumbImageContainer.css({
					top: 3,
					left: 3,
					width: 99,
					height: 99
				});
				
				if ($.browser.msie && $.browser.version < 7) {
					var $thumbImageFrameImage = $thumbImageFrame.find("img");
					var filter = $thumbImageFrameImage.attr("style");
					filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+109+"$2");
					filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+109+"$2");
					filter = filter.replace(/'crop'/ig, "'scale'");
					$thumbImageFrameImage.attr("style", filter);
				}

				zoomInTimeout = setTimeout(function() {
					clearTimeout(zoomInTimeout);
					zoomInImagePreview($thumbImageFrame);
				}, 300);
			})
			.mouseleave(function() {
				if (!_isAnimationStarted) {
					var $thumbImageFrame = $(this);
					resetImageSize($thumbImageFrame);
				}
			});

		$thumbImageZoom.mouseleave(function() {
			$(this).stop().hide();
		});
	}

	return {
		Init: initView
	}
} ();


// ----------------------------------------------
// Initializing album view VIEW_EXHIBITION
// ----------------------------------------------
PHOTOALBUM_VIEW.VIEW_EXHIBITION = function() {
	var $thumbImageZoom = null,
		_thumbImageZoomWidth = 150,
		_thumbImageZoomSpeed = 0;

	var initView = function() {
		$thumbImageZoom = $('#thumbImageZoom');
		if ($.browser.msie && parseInt($.browser.version) <= 6) {
			$thumbImageZoom.addClass('thumbImageZoomRoundedIE6');
			$thumbImageZoom.find('img.thumbImageZoomBottomIcon').css({
				width: 17,
				height: 16
			});
		}
		else {
			$thumbImageZoom.addClass('thumbImageZoomRounded');
		}

		$('span.thumbImageFrame').append('<img src="../userpages/images/photoalbum/exhibition_thumb_frame.png" width="100%">');

		$('img.thumbImage').each(function() {
			var $thumbImage = $(this),
				thumbImageSrc = $thumbImage.attr('orgsrc'),
				thumbImageWidth = $thumbImage.attr('owidth'),
				thumbImageHeight = $thumbImage.attr('oheight');

			var maxImageWidth = 108,
				maxImageHeight = 108;

			if (thumbImageWidth > maxImageWidth) {
				thumbImageHeight = Math.ceil((thumbImageHeight / thumbImageWidth) * maxImageWidth);
				thumbImageWidth = maxImageWidth;
			}
			if (thumbImageHeight > maxImageHeight) {
				thumbImageWidth = Math.ceil((thumbImageWidth / thumbImageHeight) * maxImageHeight);
				thumbImageHeight = maxImageHeight;
			}

			$thumbImage.attr({
				src: thumbImageSrc,
				width: thumbImageWidth,
				orgwidth: thumbImageWidth,
				orgheight: thumbImageHeight
			});
		});

		arrangeThumbImages();
	}

	var arrangeThumbImages = function() {
		$('img.thumbImage').each(function() {
			var $thumbImage = $(this),
				thumbImageTop = Math.ceil((108 - $thumbImage.attr('orgheight')) / 2) + 13,
				thumbImageLeft = Math.ceil((108 - $thumbImage.attr('orgwidth')) / 2) + 12;

			$thumbImage.css({
				left: thumbImageLeft,
				top: thumbImageTop
			}).attr({
				orgleft: thumbImageLeft,
				orgtop: thumbImageTop
			});
		});
		
		$('.thumbImageHolder:nth-child(4n)').addClass("thumbImageHolderRight");

		attachThumbImageEvents();
	}

	/* image manipulations starts */
	var _isAnimationStarted = false;
	var zoomInTimeout = null;

	var zoomInImagePreview = function($thumbImage) {
		if ($thumbImageZoom.is(':animated')) { return false; }

		_isAnimationStarted = true;

		var $thumbImageHolder = $thumbImage.closest('.thumbImageHolder');

		var thumbImageWidth = $thumbImage.width(),
			thumbImageHeight = $thumbImage.height(),
			thumbImageLeft = $thumbImage.offset().left - 20,
			thumbImageTop = $thumbImage.offset().top - 20;

		var thumbImageId = $thumbImage.attr('imageid'),
			thumbImageOrgWidth = $thumbImage.attr('owidth'),
			thumbImageOrgHeight = $thumbImage.attr('oheight');

		var isPreviewImageLiked = null;
		if (typeof COMMENT != 'undefined' && !!COMMENT.GetItemLiked) {
			isPreviewImageLiked = !!COMMENT.GetItemLiked(thumbImageId);
		}

		var imagePreviewLeft = thumbImageLeft - Math.round((_thumbImageZoomWidth - thumbImageWidth) / 2),
			imagePreviewTop = thumbImageTop - Math.round((thumbImageOrgHeight - thumbImageHeight) / 2);

		var thumbImageUrl = $thumbImage.closest('a').attr('href');
		var thumbImageDesc = PHOTOALBUM_VIEW.AddImageDescEllipses($thumbImageHolder.find('.lblThumbImageDesc').html(), thumbImageUrl);
		var thumbImageDescClassName = thumbImageDesc.length ? '' : 'thumbImageZoomDescEmpty';

		var thumbImageCommentsCount = $thumbImageHolder.find('.lblThumbImageComments').text();
		var thumbImageLikesCount = $thumbImageHolder.find('.lblThumbImageLikes').text();

		var zoomImagePreviewStyles = $.browser.msie ? { 'width': thumbImageOrgWidth} : { 'max-width': thumbImageOrgWidth };

		$thumbImageZoom
			.css({
				display: 'block',
				left: thumbImageLeft,
				top: thumbImageTop,
				width: thumbImageWidth
			})
			.find('div.thumbImageZoomHolder').css(zoomImagePreviewStyles).end()
			.find('a.thumbImagePreview').attr('href', thumbImageUrl).empty().append('<img id="zoomImagePreview" imageid="' + thumbImageId + '" src="' + $thumbImage.attr('src') + '" width="100%" />').end()
			.find('p.thumbImageZoomDesc').hide().end()
			.stop()
			.animate({
				left: imagePreviewLeft,
				top: imagePreviewTop,
				width: _thumbImageZoomWidth
			}, {
				duration: _thumbImageZoomSpeed,
				complete: function() {
					$(this).css('overflow', 'visible')
						.find('p.thumbImageZoomDesc')
							.removeClass('thumbImageZoomDescEmpty').addClass(thumbImageDescClassName).html(thumbImageDesc).show();

					$('#thumbImageZoomCommentsCount').text(thumbImageCommentsCount == '' ? 0 : thumbImageCommentsCount);
					$('#thumbImageZoomLikesCount').text(thumbImageLikesCount == '' ? 0 : thumbImageLikesCount);
					$('#thumbImageZoomLikeButton').show();

					if (isPreviewImageLiked) {
						$('#thumbImageZoomLikeButton').hide();
					}
				}
			});

		resetImageSize($thumbImage);
	}

	var resetImageSize = function($thumbImage) {
		_isAnimationStarted = false;

		var thumbImageWidth = parseInt($thumbImage.attr('orgwidth')),
			thumbImageHeight = parseInt($thumbImage.attr('orgheight')),
			thumbImageLeft = parseInt($thumbImage.attr('orgleft')),
			thumbImageTop = parseInt($thumbImage.attr('orgtop'));

		$thumbImage.css({
			top: thumbImageTop,
			left: thumbImageLeft
		}).attr({
			width: thumbImageWidth
		});

		var $thumbImageFrame = $thumbImage.closest('.thumbImageHolder').find('.thumbImageFrame');
		
		$thumbImageFrame.css({
			top: 0,
			left: 0,
			width: 136
		});
		
		if ($.browser.msie && $.browser.version < 7) {
			var $thumbImageFrameImage = $thumbImageFrame.find("img");
			var filter = $thumbImageFrameImage.attr("style");
			filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+136+"$2");
			filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+163+"$2");
			filter = filter.replace(/'scale'/ig, "'crop'");
			$thumbImageFrameImage.attr("style", filter);
		}

		if (zoomInTimeout) {
			clearTimeout(zoomInTimeout);
		}
	}

	var attachThumbImageEvents = function() {
		$('img.thumbImage')
			.mouseenter(function() {
				var $thumbImage = $(this);

				var thumbImageWidth = $thumbImage.width(),
					thumbImageHeight = $thumbImage.height(),
					thumbImageResizedHeight = thumbImageHeight + Math.ceil(thumbImageHeight * 0.02),
					thumbImageResizedWidth = thumbImageWidth + Math.ceil(thumbImageWidth * 0.02),
					thumbImageResizedLeft = parseInt($thumbImage.css('left')) - Math.ceil((thumbImageResizedHeight - thumbImageHeight) / 2),
					thumbImageResizedTop = parseInt($thumbImage.css('top')) - Math.ceil((thumbImageResizedHeight - thumbImageHeight) / 2);

				var $thumbImageFrame = $thumbImage.closest('.thumbImageHolder').find('.thumbImageFrame');
				
				$thumbImageFrame.css({
					top: -2,
					left: -2,
					width: 140
				});

				$thumbImage.css({
					top: thumbImageResizedTop,
					left: thumbImageResizedLeft
				}).attr({
					width: thumbImageResizedWidth
				});
				
				if ($.browser.msie && $.browser.version < 7) {
					var $thumbImageFrameImage = $thumbImageFrame.find("img");
					var filter = $thumbImageFrameImage.attr("style");
					filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+140+"$2");
					filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+168+"$2");
					filter = filter.replace(/'crop'/ig, "'scale'");
					$thumbImageFrameImage.attr("style", filter);
				}

				zoomInTimeout = setTimeout(function() {
					clearTimeout(zoomInTimeout);
					zoomInImagePreview($thumbImage);
				}, 300);
			})
			.mouseleave(function() {
				if (!_isAnimationStarted) {
					var $thumbImage = $(this);
					resetImageSize($thumbImage);
				}
			});

		$thumbImageZoom.mouseleave(function() {
			$(this).stop().hide();
		});
	}

	return {
		Init: initView
	}
} ();


// ----------------------------------------------
// Initializing album view VIEW_COMPACT
// ----------------------------------------------
PHOTOALBUM_VIEW.VIEW_COMPACT = function() {
	var $thumbImageZoom = null,
		_thumbImageZoomWidth = 150,
		_thumbImageZoomSpeed = 0;

	var initView = function() {
		$thumbImageZoom = $('div.thumbImageZoom');
		if ($.browser.msie && parseInt($.browser.version) <= 6) {
			$thumbImageZoom.addClass('thumbImageZoomRoundedIE6');
			$thumbImageZoom.find('img.thumbImageZoomBottomIcon').css({
				width: 17,
				height: 16
			});
		}
		else {
			$thumbImageZoom.addClass('thumbImageZoomRounded');
		}

		$('span.thumbImageFrame').append('<img src="../userpages/images/photoalbum/compact_thumb_frame.png" width="100%">');

		$('img.thumbImage').each(function() {
			var $thumbImage = $(this),
				thumbImageSrc = $thumbImage.attr('orgsrc'),
				thumbImageWidth = parseInt($thumbImage.attr('owidth')),
				thumbImageHeight = parseInt($thumbImage.attr('oheight'));

			$thumbImage.attr('src', thumbImageSrc);

			var thumbImageDims = {};
			if (thumbImageWidth > thumbImageHeight) {
				thumbImageDims.height = '100%';
			}
			else {
				thumbImageDims.width = '100%';
			}

			$thumbImage.attr({
				orgwidth: thumbImageWidth,
				orgheight: thumbImageHeight
			}).css(thumbImageDims);
		}).bind("click", function() {
			var navigateUrl = $(this).closest("a").attr("href");
			document.location.href = navigateUrl;
		});

		arrangeThumbImages();
	}

	var arrangeThumbImages = function() {
		$('img.thumbImage').wrap('<span class="thumbImageContainer"></span>').each(function() {
			var $thumbImage = $(this);

			$thumbImage.parent().attr({
				orgtop: 13,
				orgleft: 12
			});
		});
		$('.thumbImageHolder:nth-child(4n)').addClass("thumbImageHolderRight");

		attachThumbImageEvents();
	}

	/* image manipulations */
	var _isAnimationStarted = false;
	var zoomInTimeout = null;

	var zoomInImagePreview = function($thumbImage) {
		if ($thumbImageZoom.is(':animated')) { return false; }

		_isAnimationStarted = true;

		var $thumbImageHolder = $thumbImage.closest('.thumbImageHolder');

		var $thumbImageContainer = $thumbImage.parent();

		var thumbImageWidth = $thumbImageContainer.width(),
			thumbImageHeight = $thumbImageContainer.height(),
			thumbImageLeft = $thumbImageContainer.offset().left - 20,
			thumbImageTop = $thumbImageContainer.offset().top - 20;

		var thumbImageId = $thumbImage.attr('imageid'),
			thumbImageOrgWidth = $thumbImage.attr('owidth'),
			thumbImageOrgHeight = $thumbImage.attr('oheight');

		var isPreviewImageLiked = null;
		if (typeof COMMENT != 'undefined' && !!COMMENT.GetItemLiked) {
			isPreviewImageLiked = !!COMMENT.GetItemLiked(thumbImageId);
		}

		var imagePreviewLeft = thumbImageLeft - Math.round((_thumbImageZoomWidth - thumbImageWidth) / 2),
			imagePreviewTop = thumbImageTop - Math.round((thumbImageOrgHeight - thumbImageHeight) / 2);

		var thumbImageUrl = $thumbImage.closest('a').attr('href');
		var thumbImageDesc = PHOTOALBUM_VIEW.AddImageDescEllipses($thumbImageHolder.find('.lblThumbImageDesc').html(), thumbImageUrl);
		var thumbImageDescClassName = thumbImageDesc.length ? '' : 'thumbImageZoomDescEmpty';

		var thumbImageCommentsCount = $thumbImageHolder.find('.lblThumbImageComments').text();
		var thumbImageLikesCount = $thumbImageHolder.find('.lblThumbImageLikes').text();

		var zoomImagePreviewStyles = $.browser.msie ? { 'width': thumbImageOrgWidth } : { 'max-width': thumbImageOrgWidth };

		$thumbImageZoom
			.css({
				display: 'block',
				left: thumbImageLeft,
				top: thumbImageTop,
				width: thumbImageWidth
			})
			.find('div.thumbImageZoomHolder').css(zoomImagePreviewStyles).end()
			.find('a.thumbImagePreview').attr('href', thumbImageUrl).empty().append('<img id="zoomImagePreview" imageid="' + thumbImageId + '" src="' + $thumbImage.attr('src') + '" width="100%" />').end()
			.find('p.thumbImageZoomDesc').hide().end()
			.stop()
			.animate({
				left: imagePreviewLeft,
				top: imagePreviewTop,
				width: _thumbImageZoomWidth
			}, {
				duration: _thumbImageZoomSpeed,
				complete: function() {
					$(this).css('overflow', 'visible')
						.find('p.thumbImageZoomDesc')
							.removeClass('thumbImageZoomDescEmpty').addClass(thumbImageDescClassName).html(thumbImageDesc).show();

					$('#thumbImageZoomCommentsCount').text(thumbImageCommentsCount == '' ? 0 : thumbImageCommentsCount);
					$('#thumbImageZoomLikesCount').text(thumbImageLikesCount == '' ? 0 : thumbImageLikesCount);
					$('#thumbImageZoomLikeButton').show();

					if (isPreviewImageLiked) {
						$('#thumbImageZoomLikeButton').hide();
					}
				}
			});
		
		resetImageSize($thumbImage);
	}

	var resetImageSize = function($thumbImage) {
		_isAnimationStarted = false;

		var thumbImageWidth = parseInt($thumbImage.attr('orgwidth')),
			thumbImageHeight = parseInt($thumbImage.attr('orgheight')),
			thumbImageLeft = parseInt($thumbImage.attr('orgleft')),
			thumbImageTop = parseInt($thumbImage.attr('orgtop'));

		$thumbImage.parent().css({
			top: 13,
			left: 12,
			width: 108,
			height: 81
		});

		var $thumbImageFrame = $thumbImage.closest('.thumbImageHolder').find('.thumbImageFrame');
		
		$thumbImageFrame.css({
			top: 0,
			left: 0,
			width: 136
		});
		
		if ($.browser.msie && $.browser.version < 7) {
			var $thumbImageFrameImage = $thumbImageFrame.find("img");
			var filter = $thumbImageFrameImage.attr("style");
			filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+136+"$2");
			filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+131+"$2");
			filter = filter.replace(/'scale'/ig, "'crop'");
			$thumbImageFrameImage.attr("style", filter);
		}

		if (zoomInTimeout) {
			clearTimeout(zoomInTimeout);
		}
	}

	var attachThumbImageEvents = function() {
		$('img.thumbImage')
			.mouseenter(function() {
				var $thumbImage = $(this),
					$thumbImageContainer = $thumbImage.parent();

				var thumbImageWidth = $thumbImageContainer.width(),
					thumbImageHeight = $thumbImageContainer.height(),
					thumbImageResizedHeight = thumbImageHeight + Math.ceil(thumbImageHeight * 0.02),
					thumbImageResizedWidth = thumbImageWidth + Math.ceil(thumbImageWidth * 0.02),
					thumbImageResizedLeft = parseInt($thumbImageContainer.css('left')) - Math.ceil((thumbImageResizedHeight - thumbImageHeight) / 2),
					thumbImageResizedTop = parseInt($thumbImageContainer.css('top')) - Math.ceil((thumbImageResizedHeight - thumbImageHeight) / 2);

				var $thumbImageFrame = $thumbImage.closest('.thumbImageHolder').find('.thumbImageFrame');
				
				$thumbImageFrame.css({
					top: -2,
					left: -2,
					width: 140
				});
				
				if ($.browser.msie && $.browser.version < 7) {
					var $thumbImageFrameImage = $thumbImageFrame.find("img");
					var filter = $thumbImageFrameImage.attr("style");
					filter = filter.replace(/(width:\s+)+[0-9]+(px)/ig, "$1"+140+"$2");
					filter = filter.replace(/(height:\s+)+[0-9]+(px)/ig, "$1"+135+"$2");
					filter = filter.replace(/'crop'/ig, "'scale'");
					$thumbImageFrameImage.attr("style", filter);
				}

				$thumbImageContainer.css({
					top: thumbImageResizedTop,
					left: thumbImageResizedLeft,
					width: thumbImageResizedWidth,
					height: thumbImageResizedHeight
				});

				zoomInTimeout = setTimeout(function() {
					clearTimeout(zoomInTimeout);
					zoomInImagePreview($thumbImage);
				}, 300);
			})
			.mouseleave(function() {
				if (!_isAnimationStarted) {
					var $thumbImage = $(this);
					resetImageSize($thumbImage);
				}
			});

		$thumbImageZoom.mouseleave(function() {
			$(this).stop().hide();
		});
	}

	return {
		Init: initView
	}
} ();


var PHOTOALBUM_SINGLE_VIEW = function() {
	var init = function() {
		$("#singleViewMenuBarBg").css({
			opacity: 0.24
		});
	}

	return {
		Init: init
	}
} ();

var FLASHSLIDESHOW = function() {
	function logmsg(s) {
		try {
			if (console) {
				console.log(s);
				console.log(getKeys(s));
			}
		}
		catch (e) {
			//IE..
		}
	}

    var sendmail = function(mailData) {
        var pageId = $(".fotoalbumslideshowdata").attr("data-pageid");
        var postUrl = $(".fotoalbumslideshowdata").attr("data-callback");

        var requestData = {
            pageid: pageId,
            sessionid: mailData.sessionid,
            type: mailData.type,
            label: mailData.label,
            toemail: mailData.toemail,
            id: mailData.id,
            yourname: mailData.yourname,
            yourgreeting: mailData.yourgreeting,
            youremail: mailData.youremail
        }

        logmsg(mailData);
        $.ajax({
            url: postUrl + "?action=sendmail",
            type: "post",
            dataType: "json",
            data: requestData,
            success: function(responseData) {
                var flashResponseData = {};

                if (responseData.Status == "OK") {
                    flashResponseData = {
                        status: 200
                    };
                }
                else if (responseData.Status == "Error") {
                    flashResponseData = {
                        status: 400,
                        message: responseData.Message
                    }
                }
                callbackFl(mailData, flashResponseData);

            }
        });
    }

    var callbackFl = function(flashRequestData, flashResponseData) {
        if (PHOTOSLIDESHOW.GetSlideshowFlashObject() && PHOTOSLIDESHOW.GetSlideshowFlashObject()[flashRequestData.callback]) {
            PHOTOSLIDESHOW.GetSlideshowFlashObject()[flashRequestData.callback](flashResponseData);
        }
    }

    var ioerror = function(errorData) {
        logmsg(errorData);
        return { status: 200 };
    }

    var count = function(countData) {
        logmsg(countData);
        return { status: 200 };
    }

    var getKeys = function(obj) { var keys = ''; for (var key in obj) { keys = keys + ' ' + key.toString(); } return keys; }

    return {
        sendmail: sendmail,
        ioError: ioerror,
        count: count
    }
} ();

$(function() {
	PHOTOALBUM_VIEW.InitModule();
	PHOTOALBUM_SINGLE_VIEW.Init();
});

