window.dapi = function() {
	function a() {
		k("connected"), e(), f()
	}

	function b() {
		var a = document.getElementsByTagName("canvas")[0];
		a && c(a), c(document.body)
	}

	function c(a) {
		a.addEventListener("touchstart", function(a) {
			Z = a
		}, !0), a.addEventListener("touchend", function(a) {
			null == Z && (Z = a)
		}, !0)
	}

	function d(a) {
		aa.postMessage(a)
	}

	function e() {
		aa.init(function(a) {
			i(a)
		})
	}

	function f() {
		w(fa.getDapiData, {})
	}

	function g(a) {
		var b = _.version;
		_ = a, _.version = b, !$ && _.adData && ($ = !0)
	}

	function h(a) {
		v(a)
	}

	function i(a) {
		a = aa.parseMessage(a);
		var b = a.name,
			c = a.data;
		j(b)
			.call(null, c)
	}

	function j(a) {
		return ca[a] || ca["default"]
	}

	function k(a, b) {
		return !!a && (d({
			name: a,
			data: b || {}
		}), !0)
	}

	function l(a) {
		a = a || {}, x(da.failToCloseAd, a)
	}

	function m(a) {
		x(da.assetLoaded, a)
	}

	function n() {
		_.adData.shouldExtractXYCoordinates && b(), x(da.ready)
	}

	function o(a) {
		a = a || {}, x(da.viewableChange, a)
	}

	function p(a) {
		a = a || {}, x(da.timeUpdate, a.timeElapsed)
	}

	function q(a) {
		a = a || {}, x(da.closeButtonVisibilityChange, a.isCloseButtonVisible)
	}

	function r() {
		x(da.audioVolumeChange, _.audioVolume)
	}

	function s(a) {
		a = a || {}, x(da.adResized, a)
	}

	function t() {
		x(da.adRewarded, {})
	}

	function u() {
		return +new Date + "" + Math.random()
	}

	function v(a) {
		if (!ba.isObject(a) || !a.id) return !1;
		var b = W[a.id];
		delete W[a.id], ba.isFunction(b) && b(a.callbackData)
	}

	function w(a, arguments, b) {
		if (!ba.isString(a) || !a.length) return !1;
		var c = null;
		if (b) {
			if (!ba.isFunction(b)) return !1;
			c = u(), W[c] = b
		}
		return k(a, {
			id: c,
			arguments: arguments
		}), !0
	}

	function x(a, b) {
		var c = X[a];
		if (c) {
			ba.isDefined(b) && (b = [b]);
			for (var d = 0; d < c.length; d++) c[d].apply(null, b)
		}
	}

	function y(a, b) {
		return !(!ba.isFunction(b) || !ba.isString(a)) && void(X[a] ? X[a].push(b) : X[a] = [b])
	}

	function z(a, b) {
		var c;
		ba.isString(a) && ba.isDefined(X[a]) && (ba.isDefined(b) ? (c = X[a].indexOf(b), c > -1 && (X[a].splice(c, 1), 0 === X[a].length && delete X[a])) : delete X[a])
	}

	function A() {
		w(fa.replay, {})
	}

	function B() {
		w(fa.close, {})
	}

	function C(a, b, c) {
		w(fa.open, {
			url: a,
			params: b || {}
		}, c || null)
	}

	function D(a) {
		w(fa.useCustomClose, {
			useCustomClose: a
		})
	}

	function E(a, b) {
		w(fa.openStoreUrl, a, b || null)
	}

	function F(a) {
		Z && Z.touches && Z.touches[0] && Z.touches[0].screenX && Z.touches[0].screenY && (a.screenX = Z.touches[0].screenX, a.screenY = Z.touches[0].screenY)
	}

	function G(a, b) {
		var c = a || {};
		_.adData.shouldExtractXYCoordinates && F(c), E(c, b)
	}

	function H(a, b) {
		console.log(a, b)

		if (typeof(a) != "undefined"){
			window.open(a)
		} else {
			store_url = window.$environment.packageConfig.iosLink || window.$environment.packageConfig.androidLink
			console.log(store_url)
			window.open(store_url, "_blank")
		}
	}

	function I() {
		return "ready" == _.state
	}

	function J() {
		return _.version
	}

	function K() {
		return _.isViewable
	}

	function L() {
		return _.deviceData
	}

	function M() {
		return _.adData
	}

	function N() {
		return _.appData
	}

	function O() {
		return _.audioVolume
	}

	function P() {
		return _.screenSize
	}

	function Q() {
		return _.adData.timeData
	}

	function R() {
		return _.adData.isCloseButtonVisible
	}

	function S() {
		w(fa.reward, {})
	}

	function T() {
		return _.creativeAssets
	}

	function U(a) {
		w(fa.notifyAssetFailed, a || {})
	}

	function V(a, b) {
		var c = {
			eventName: a,
			data: b || {}
		};
		w(fa.triggerEvent, c)
	}
	var W = {},
		X = {},
		Y = {
			communicationPrefix: "connection."
		},
		Z = null,
		$ = !1,
		_ = {
			version: "1.0.19",
			audioVolume: 0,
			screenSize: {
				"width": window.screen.width,
				"height": window.screen.height
			},
			deviceData: {},
			state: "ready",

			isViewable: 1,
			creativeAssets: {},
            adData: {
                "shouldExtractXYCoordinates": true
            }
		};
	Y.dapiEvents = {
		stateChange: "stateChange",
		adRewarded: "adRewarded",
		ready: "ready",
		viewableChange: "viewableChange",
		timeUpdate: "timeUpdate",
		closeButtonVisibilityChange: "closeButtonVisibilityChange",
		audioVolumeChange: "audioVolumeChange",
		adResized: "adResized",
		failToCloseAd: "failToCloseAd",
		assetLoaded: "assetLoaded"
	}, Y.connectionEvents = {
		adRewarded: Y.communicationPrefix + "adRewarded",
		ready: Y.communicationPrefix + "ready",
		adResized: Y.communicationPrefix + "adResized",
		viewableChange: Y.communicationPrefix + "viewableChange",
		timeUpdate: Y.communicationPrefix + "timeUpdate",
		closeButtonVisibilityChange: Y.communicationPrefix + "closeButtonVisibilityChange",
		audioVolumeChange: Y.communicationPrefix + "audioVolumeChange",
		updateDapiData: Y.communicationPrefix + "updateDapiData",
		handleFunctionCallback: Y.communicationPrefix + "handleFunctionCallback",
		failToCloseAd: Y.communicationPrefix + "failToCloseAd",
		assetLoaded: Y.communicationPrefix + "assetLoaded"
	}, Y.connectionFunctions = {
		open: Y.communicationPrefix + "open",
		openStoreUrl: Y.communicationPrefix + "openStoreUrl",
		close: Y.communicationPrefix + "close",
		replay: Y.communicationPrefix + "replay",
		useCustomClose: Y.communicationPrefix + "useCustomClose",
		reward: Y.communicationPrefix + "reward",
		getDapiData: Y.communicationPrefix + "getDapiData",
		triggerEvent: Y.communicationPrefix + "triggerEvent",
		notifyAssetFailed: Y.communicationPrefix + "notifyAssetFailed"
	};
	var aa = function() {
			var a = "$$",
				b = "DAPI_SERVICE:",
				c = "DAPI_AD:";
			return {
				init: function(a) {
					window.addEventListener("message", a, !1)
				},
				formatMessage: function(a) {
					return "$$" + c + JSON.stringify(a)
				},
				postMessage: function(a) {
					a = this.formatMessage(a), window.parent.postMessage(a, "*")
				},
				parseMessage: function(c) {
					var d = c.data,
						e = d.indexOf(a + b);
					if (e !== -1) {
						var f = d.slice(e + a.length);
						return this.getParams(f)
					}
					return {}
				},
				getParams: function(a) {
					var c, d = [],
						e = a.split("/"),
						f = e.length;
					if (a.indexOf(b) === -1) {
						if (f >= 2 && f % 2 === 0)
							for (c = 0; c < f; c += 2) d[e[c]] = e.length >= c + 1 ? decodeURIComponent(e[c + 1]) : null
					} else {
						var g = a.split(b);
						"undefined" != typeof g[1] && (d = JSON && JSON.parse(g[1]))
					}
					return d
				}
			}
		}(),
		ba = function() {
			function a(a, b) {
				return typeof a === b
			}

			function b(b) {
				return a(b, "object")
			}

			function c(b) {
				return a(b, "string")
			}

			function d(b) {
				return a(b, "function")
			}

			function e(b) {
				return !a(b, "undefined")
			}

			function f(a) {
				return Array.isArray(a)
			}
			return {
				isObject: b,
				isString: c,
				isFunction: d,
				isDefined: e,
				isArray: f
			}
		}(),
		ca = {
			"default": function() {}
		},
		da = Y.dapiEvents,
		ea = Y.connectionEvents,
		fa = Y.connectionFunctions;
	ca[ea.updateDapiData] = g, ca[ea.ready] = n, ca[ea.adRewarded] = t, ca[ea.adResized] = s, ca[ea.viewableChange] = o, ca[ea.timeUpdate] = p, ca[ea.closeButtonVisibilityChange] = q, ca[ea.audioVolumeChange] = r, ca[ea.handleFunctionCallback] = h, ca[ea.failToCloseAd] = l, ca[ea.assetLoaded] = m, a();
	var ga = {
		replay: A,
		close: B,
		open: C,
		isReady: I,
		useCustomClose: D,
		addEventListener: y,
		removeEventListener: z,
		openStoreUrl: H,
		getVersion: J,
		getDeviceData: L,
		getAdData: M,
		getAppData: N,
		getScreenSize: P,
		isViewable: K,
		reward: S,
		triggerEvent: V,
		getAudioVolume: O,
		getTimeData: Q,
		isCloseButtonVisible: R,
		getCreativeAssets: T,
		notifyAssetFailed: U
	};
	return ga
}();
window.dispatchEvent(new Event("luna:start"))
//# sourceMappingURL=dapi.js.map