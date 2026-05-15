# 06_script.js 拆解结果

## 一句话总结

**原 1009 KB → 7.5 KB**(压缩了 99.3%),压的不是代码而是**逐帧 PNG 动画数据**。代码本身没有任何混淆,只是把动画的每一帧都以 base64 PNG 直接塞进 JS 数组里。

## 文件对照

| 文件 | 大小 | 内容 |
|---|---|---|
| `06_script.js` | 1009 KB | **原版**(94% 是 base64 帧数据,6% 是逻辑) |
| `06_script.unframed.js` | 7.5 KB | **纯逻辑**,base64 数组已替换为对 `06_frames/.../NNN.png` 的引用 |
| `06_frames/` | 83 张 PNG | 解码出来的帧动画素材 |

## 6 个帧动画组(全在 `06_frames/`)

| 名字 | 帧数 | 周期 | 元素选择器 | 是什么 |
|---|---|---|---|---|
| `JiangLi` | 10 | (静态查表) | `.jiangli1-1` ~ `.jiangli5-10` | **10 个奖品图标**(777、金币、钞票等),5 套抽奖结果各引用 10 个图标摆位 |
| `spina` | 5 | (静态查表) | `.spin` 初始化 | **SPIN 按钮**的 5 种状态(SPIN x2、SPIN x5 等) |
| `jiangA` | 20 | 100 ms / 帧(2s 循环) | `.jiang` | **奖品图标的发光循环动画**(由 `jiangF()` 驱动,不自动启动) |
| `qianA` | 16 | 100 ms / 帧 | `.tiaoqian` | **金钱飘落动画**(由 `qianF()` 驱动,不自动启动) |
| `GuangA` | 15 | **50 ms** / 帧(0.75s 循环) | `.guang` | **方框光环旋转动画**(`GuangF()` 自动启动) |
| `endInF` | 17 | 100 ms / 帧 | `.end-guang` | **"BIG WIN" 结束特效**(`endinF()` 自动启动) |

## 代码结构

```
1. 声明 JiangLi 数组(10 张奖品图)
2. 声明 spina 数组(5 张 SPIN 按钮)
   $('.spin').css('background-image', spina[0])   ← 设初始按钮
3. 静态查表 — 给 5×10=50 个 .jiangliX-Y 元素分配奖品图
   $('.jiangli1-1').css('background-image', JiangLi[2])
   ... (50 行类似)
4. 声明 jiangA 数组 + 定义 jiangF() 帧动画函数(不自动启动)
5. 声明 qianA 数组 + 定义 qianF() 帧动画函数(不自动启动)
6. 声明 GuangA 数组 + 立刻启动 GuangF()
7. 声明 endInF 数组 + 立刻启动 endinF()
```

## 帧动画的标准模式(贯穿整个 playable)

```js
var Arr = ['frames/Arr/001.png', 'frames/Arr/002.png', ...]
function play() {
  var i = 0
  setInterval(function() {
    $('.someElement').css('background-image', Arr[i])
    i++
    if (i >= Arr.length) i = 0
  }, 100)
}
```

不用任何动画框架(没 Spine / DragonBones / Lottie / PIXI / Cocos),纯 jQuery + `setInterval` + 切 `background-image`。这就是 AppLovin 这类轻量 playable 的常见做法 — 简单粗暴但跨平台兼容性好。

## 关于 `jiangF()` / `qianF()` 不自动启动

注释里写着 `// jiangF()` / `// qianF()`,说明这俩动画是**事件触发**的,大概率在另一个 script 块(`09_script.js` 1MB 那个,或 `11_script.js`)里、用户点 SPIN 后的中奖/动画流程才会调用。如果想看完整逻辑,得继续展开 `09_script.js`。

## 复原回原版的方法

如果出于某种原因要把这 83 帧重新内联回 JS,可以这样:

```bash
python3 -c "
import base64, re, pathlib
js = open('06_script.unframed.js').read()
def reinline(m):
    name = m.group(1)
    paths = re.findall(r\"'frames/[^/]+/(\d+\.png)'\", m.group(0))
    urls = []
    for fn in paths:
        b = base64.b64encode(open(f'06_frames/{name}/{fn}','rb').read()).decode()
        urls.append(f\"'url(data:image/png;base64,{b})'\")
    return f'var {name} = [{\",\".join(urls)}]'
re.sub(r'var (\w+) = \[\s*//[^\]]+\]', reinline, js, flags=re.S)
" > 06_script.restored.js
```

但通常你不需要 — 直接读 `06_script.unframed.js` + 翻 `06_frames/` 就能完整理解逻辑。
