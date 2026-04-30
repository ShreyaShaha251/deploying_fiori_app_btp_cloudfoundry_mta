/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["cfdeployproject/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
