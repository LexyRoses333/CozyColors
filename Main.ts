import { runStart } from "./Yuu API/RegisterStart";
import { Color } from "./Yuu API/Basic Types/Color";
import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
import { Vector2 } from "./Yuu API/Basic Types/Vector2";
import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { DefaultMenuStyles } from "./Yuu API/UI/DefaultMenuStyles";
import { Menu } from "./Yuu API/UI/Menu";


console.log('Hello there!');

const menu = new Menu(new Vector3(0, 2, 0), Quaternion.one, 2048, 1800, DefaultMenuStyles.sleek.getLight());
const layer = menu.createLayer("Text Test");

layer.uiElement.get().draw.text(new Vector2(100, 100), 'This is a ui test. 15px', 'Left', 1848, 125, -1,  Color.black, undefined, 15, Color.white);

runStart();

