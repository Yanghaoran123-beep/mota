main.floors.MT1=
{
    "floorId": "MT1",
    "title": "主塔 1 层",
    "name": "1",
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
        "10,1": [
            {
                "type": "openShop",
                "id": "shop1",
                "open": true
            }
        ]
    },
    "changeFloor": {
        "3,5": {
            "floorId": ":before",
            "stair": "upFloor"
        },
        "11,11": {
            "floorId": ":next",
            "stair": "downFloor"
        }
    },
    "beforeBattle": {},
    "afterBattle": {
        "11,4": [
            {
                "type": "setValue",
                "name": "flag:door_MT1_10_3",
                "operator": "+=",
                "value": "1"
            }
        ],
        "9,4": [
            {
                "type": "setValue",
                "name": "flag:door_MT1_10_3",
                "operator": "+=",
                "value": "1"
            }
        ]
    },
    "afterGetItem": {},
    "afterOpenDoor": {},
    "autoEvent": {
        "10,3": {
            "0": {
                "condition": "flag:door_MT1_10_3==2",
                "currentFloor": true,
                "priority": 0,
                "delayExecute": false,
                "multiExecute": false,
                "data": [
                    {
                        "type": "openDoor"
                    },
                    {
                        "type": "setValue",
                        "name": "flag:door_MT1_10_3",
                        "operator": "=",
                        "value": "null"
                    }
                ]
            }
        }
    },
    "cannotMove": {},
    "map": [
    [  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1,  1],
    [  1, 22,202,201,  1, 31, 31, 29,  1,  7,131,  8,  1],
    [  1, 27,201,203,  1, 31, 29, 29,  1, 30, 70, 30,  1],
    [  1,  1,  1, 82,  1,  1, 81,  1,  1,  1, 85,  1,  1],
    [  1,  1, 31, 31,  1,  0,202,  0,  1,215,  0,215,  1],
    [  1,  1, 31, 88, 81,213,  0,  0,  1,  1, 81,  1,  1],
    [  1,  1, 31, 31,  1,  0,  0,  0,  1,201, 33,201,  1],
    [  1,  1,  1,  1,  1,  0,  0,  0, 81,202, 33, 21,  1],
    [  1, 71,213, 27,  1,  0,  1,  1,  1,  1,  1,  1,  1],
    [  1,213, 32, 32,  1,202,  0,  0,219,  0,206, 33,  1],
    [  1, 29, 29,205,  1,219,  0,  0,  0,  0,  0,206,  1],
    [  1, 29,205,203, 81,  0,205,213,219,  0,  0, 87,  1],
    [  1,  1,  1,  1,  1, 30, 70, 30,  1,  1,  1,  1,  1]
],
    "bgmap": [

],
    "fgmap": [

]
}