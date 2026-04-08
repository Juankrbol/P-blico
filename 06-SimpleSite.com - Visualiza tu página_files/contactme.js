var CONTACTME_FORM = function() {
	var _isIE = null,
		lblErrEmptyName,
		lblErrEmptyEmail,
		lblErrEmptyMessage,
		$inputName,
		$inputEmail,
		$inputMessage;
	
	var init = function() {
		_isIE = $.browser.msie ? true : false;
		
		lblErrEmptyName = $("span.lblErrEmptyName").html();
		lblErrEmptyEmail = $("span.lblErrEmptyEmail").html();
		lblErrEmptyMessage = $("span.lblErrEmptyMessage").html();
		
		$inputName = $("input.txtYourname");
		$inputEmail = $("input.txtEmail");
		$inputMessage = $("textarea.txtGreeting");
		
		createCaptcha();
		initTextFieldsPlaceholders();
		initContactMeForm();
		
		autoValidateFormFields();
		
		if ($("#sentMessage").length) {
			$(".tmpMainRich").remove();
			$(".tmpMainPicBox").css("visibility", "hidden");
		}
	}

	// Create reCaptcha
	var createCaptcha = function() {
		if ($("#recaptcha_container").length) {
			var publicKey = $(".inpPublickey").val();

			var reCaptchaSettings = $("div.reCaptchaSettings").text();
			reCaptchaSettings = reCaptchaSettings.split(";");
			var reCaptchaTexts = {};
			$.each(reCaptchaSettings, function(i, setting) {
				setting = setting.split("=");
				reCaptchaTexts[setting[0]] = setting[1];
			});

			Recaptcha.create(publicKey, "recaptcha_container", {
				theme: "red",
				custom_translations: reCaptchaTexts,
				callback: function() {
					try {
						Recaptcha.focus_response_field();
					}
					catch (error) { }

					$("input#recaptcha_response_field").keydown(function(e) {
						if (e.keyCode == 13) {
							return false;
						}
					});
				}
			});

			$("a.lbtnSend").bind("click", function() {
				$("input.inpCaptchaChallenge").val(Recaptcha.get_challenge());
				$("input.inpCaptchaResponse").val(Recaptcha.get_response());
			});
		}
	}
	
	var initTextFieldsPlaceholders = function() {
		$("#contactMeForm :input")
			.focus(function() {
				if ( _isIE ) {
					var $input = $(this).removeClass("inactiveInput"),
						inputText = $input.val(),
						placeholderText = $input.attr("placeholder");
						
					if ( inputText === placeholderText ) {
						$input.val("");
					}
				}
				
				hideErrorTooltip();
			})
			.blur(function() {
				if ( _isIE ) {
					var $input = $(this),
						inputText = $input.val(),
						placeholderText = $input.attr("placeholder");
						
					if ( inputText === placeholderText || !$.trim(inputText).length ) {
						$input.addClass("inactiveInput").val(placeholderText);
					}
				}
			})
			.blur();
	}
	
	var initContactMeForm = function() {
		$("a.lbtnSend").click(function(e) {
			if (!validateFormFields()) {
				e.preventDefault();
			}
			else {
				if ( _isIE ) {
					$("#contactMeForm :input").each(function() {
						var $input = $(this),
							inputText = $input.val(),
							placeholderText = $input.attr("placeholder");
							
						if ( inputText === placeholderText ) {
							$input.val("");
						}
					});
				}
			}
		});
	}
	
	var validateMessage = function() {
		var inputMessageVal = $inputMessage.val();

		if (!$.trim(inputMessageVal).length || $.trim(inputMessageVal) == $inputMessage.attr("placeholder")) {
			displayErrorTooltip($inputMessage, lblErrEmptyMessage);
			return false;
		}

		return true;
	}

	var validateUsername = function() {
		var inputNameVal = $inputName.val();

		if (!$.trim(inputNameVal).length || $.trim(inputNameVal) == $inputName.attr("placeholder")) {
			displayErrorTooltip($inputName, lblErrEmptyName);
			return false;
		}

		return true;
	}

	var validateEmailAddress = function() {
		var inputEmailVal = $.trim($inputEmail.val()),
			emailRegExp = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})$/;
			
		if (!inputEmailVal.length || inputEmailVal == $inputEmail.attr("placeholder")) {
			displayErrorTooltip($inputEmail, lblErrEmptyEmail);
			return false;
		}
		if (!emailRegExp.test(inputEmailVal)) {
			displayErrorTooltip($inputEmail, lblErrEmptyEmail);
			return false;
		}

		return true;
	}

	var validateFormFields = function() {
		if (!validateUsername() || !validateEmailAddress() || !validateMessage()) {
			return false;
		}
		
		hideErrorTooltip();
		return true;
	}
	
	var autoValidateFormFields = function() {
		var htmErrorFieldName = $("input.htmErrorFieldName").val();

		if (!$.trim(htmErrorFieldName).length) return false;

		switch (htmErrorFieldName) {
			case "formMessage":
				$inputMessage.focus();
				validateMessage();
				break;
			case "formUsername":
				$inputName.focus();
				validateUsername();
				break;
			case "formEmail":
				$inputEmail.focus();
				validateEmailAddress();
				break;
		}
	}

	var displayErrorTooltip = function($inputField, message) {
		var inputFieldOffset = $inputField.offset(),
			inputFieldWidth = $inputField.width(),
		
		message = message.replace(/&lt;/g, "<").replace(/&gt;/g, ">");

		$("#_tooltip").remove();

		$("<div>")
			.attr("id", "_tooltip")
			.addClass("errorTooltip")
			.css({
				top: inputFieldOffset.top - 4,
				left: inputFieldOffset.left + inputFieldWidth + 5
			})
			.append(
				$("<div>").addClass("tooltipContent").html(message)
			)
			.append(
				$("<div>").addClass("tooltipBottom")
			)
			.appendTo("body");
	}

	// Hide validate error tooltip
	var hideErrorTooltip = function() {
		$("#_tooltip").remove();
	}
	

	return {
		Init: init
	}
} ();


var CONTACTME_BUILDER = function() {
	var init = function() {
		if ( $(".viewMessageContent").length ) {
			addEllipsisToMessages();
			attachEvents();
		}
	}
	
	var attachEvents = function() {
		
	}
	
	var addEllipsisToMessages = function() {
		var viewAllText = $(".viewAllText").val();
		
		$(".messageBody div span").each(function(){
			var $this = $(this),
				orgStr = $this.html(),
				tempStr = orgStr,
				parentHeight = $this.parent().height(),
				strArray = tempStr.split(" "),
				shortStr = "";
			
			$this.html(tempStr);
			
			while ($this.height() > parentHeight) {
				strArray.pop();
				shortStr = strArray.join(" ");
				$this.html(shortStr + "... " + viewAllText);
			}
			
			if (shortStr != ""){
				$this.html(shortStr + "... ");
				$("<a>").attr("href", "#").html(viewAllText).click(function(){
					$this.parent().empty().css({
						height : "auto",
						marginBottom : 12,
						overflow : "visible"
					}).html(orgStr);
					
					return false;
				}).insertAfter($this);
			}
			else {
				$this.empty().html(orgStr);
			}
		});
	}
	
	return {
		Init: init
	}
}();

$(function() {
	CONTACTME_FORM.Init();
	CONTACTME_BUILDER.Init();
})
