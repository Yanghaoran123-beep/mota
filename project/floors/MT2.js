main.floors.MT2=
{
    "floorId": "MT2",
    "title": "主塔 2 层",
    "name": "2",
    "width": 13,
    "height": 13,
    "canFlyTo": true,
    "canFlyFrom": true,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "images": [],
    "ratio": 1,
    "defaultGround": "ground",
    "firstArrive": [],
    "eachArrive": [],
    "parallelDo": "",
    "events": {
        "7,1": [
            "前面有个猪"
        ]
    },
    "changeFloor": {
        "1,1": {
            "floorId": ":before",
            "stair": "upFloor"
        },
        "11,12": {
            "floorId": ":next",
            "stair": "downFloor"
        }
    },
    "beforeBattle": {},
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {},
    "cannotMove": {},
    "map": [
    [  1, 21, 29,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1],
    [  1, 88, 30, 81,  0,  0,  0,129,  1, 22,213, 63,  1],
    [  1,  1,  1,  1,  0,  0,  0, 31,  1, 29, 33,213,  1],
    [  1, 27,215,  1,  0,  0,  0,  0,  1, 29, 29, 29,  1],
    [  1, 70, 29,202,  0,  0,  0,  0,  1,  1, 82,  1,  1],
    [  1, 27,215,  1,  0,  0,  0,  0, 29,  1, 28, 22,  1],
    [  1, 83, 82,  1,  0,  0,  0,  0,203, 81, 21, 28,  1],
    [  1, 27, 27,  1,  0,  0,  0,  0, 29,  1, 28, 21,  1],
    [  1, 28, 28,  1,  1, 81,  1,  1,  1,  1, 81,  1,  1],
    [  1, 29, 29,  1,  0,213,  0,  0,  1, 31, 29,205,  1],
    [  1, 32,211, 81, 21, 31, 31, 31,  1, 29,202,202,  1],
    [  1, 32, 32,  1, 21, 21, 21, 21,  1,205,202, 23,  1],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1, 87,  1]
],
    "bgmap": [

],
    "fgmap": [

]
}