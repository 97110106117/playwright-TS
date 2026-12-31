//static belongs to classes, not objects
class Utils {
  static takeScreenShot() {
    console.log("Capture screenshot...");
  }

  static readValueFromConfig(key) {
    console.log("value: ", key);
  }
}
//const util = new Utils();
//util.takeScreenShot(); // error: takeScreenShot is not a function

Utils.takeScreenShot(); //Capture screenshot...
Utils.readValueFromConfig("fName"); //value: fName
