main.floors.MT0=
{
    "floorId": "MT0",
    "title": "主塔 0 层",
    "name": "0",
    "canFlyTo": true,
    "canFlyFrom": true,
    "canUseQuickShop": true,
    "cannotViewMap": false,
    "defaultGround": "ground",
    "images": [],
    "ratio": 1,
    "map": [
    [ 87,202,201,201,  0,  0,  0,  0,  0,  0,  0,  0,  0],
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1, 82,205],
    [  1, 27,209, 31,  1, 27,  1, 27, 28, 31,  1, 31,  0],
    [  1,209,  0,205, 81,  0,  1, 27, 28, 31,  1, 31,  0],
    [  1,  1, 81,  1,  1,  0,  1,  1,  1, 85,  1,202,202],
    [  1, 32,206, 32,  1,202,  1,205,203,209,  1, 31,  0],
    [  1, 29,  0, 29,  1,  0, 81,205,203,209,  1,201,201],
    [  1,  1,210,  1,  1, 82,129,  1,  1,  1,  1,  0,  0],
    [  1, 31,  0,121,  1,  0,  0,  0,  0,  0,  0,  0,  0],
    [  1, 31,211, 21,  1,  0,  0,  0,  0,  0,  0, 46, 45],
    [  1,  1, 81, 83,  1,  1, 84,  1,  1,  1,203,  1,  1],
    [  1, 27, 29, 27,  1, 24, 21, 22,  1, 21, 21, 21,  1],
    [  1, 30, 33, 30,  1, 21,  0, 21,  1, 21, 22, 21,  1]
],
    "firstArrive": [],
    "parallelDo": "",
    "events": {
        "3,8": [
            {
                "type": "if",
                "condition": "switch:A",
                "true": [],
                "false": [
                    "\t[听说名字长会有猪跟着念,man]你默念了吗？",
                    "\t[猪,hero]并没有！",
                    "\t[右边有个猪,man]这座塔一共10层，快去吧！",
                    {
                        "type": "move",
                        "time": 150,
                        "keep": true,
                        "steps": [
                            "left:2"
                        ]
                    },
                    {
                        "type": "setValue",
                        "name": "switch:A",
                        "value": "true"
                    }
                ]
            }
        ],
        "6,7": [
            "前面有个猪"
        ]
    },
    "changeFloor": {
        "0,0": {
            "floorId": ":next",
            "stair": "downFloor"
        }
    },
    "afterBattle": {},
    "afterGetItem": {},
    "afterOpenDoor": {},
    "cannotMove": {},
    "bgmap": [

],
    "fgmap": [

],
    "width": 13,
    "height": 13,
    "autoEvent": {},
    "beforeBattle": {}
}