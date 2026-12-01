/*!
 * <ilny-sign> — animated I ♥ NY sign for the Heart Health quiz.
 * Artwork vectorised from the approved "Quiz design" deck (Option 1).
 *
 * Attributes
 *   mode     intro | quiz | result | static | deco | hearts
 *   step     current question number (quiz)
 *   total    number of questions (quiz)
 *   message  short encouragement shown inside the heart (quiz, desktop)
 *
 * Accessibility: the artwork is decorative (hidden from screen readers, it adds
 * no text of its own); any slotted content, such as the intro headline, stays
 * readable. All motion is skipped under prefers-reduced-motion, and every
 * looping animation stops on its own well within 5 seconds.
 *
 * The optional `message` attribute is not used by the quiz at the moment.
 */
(function () {
  'use strict';
  if (!window.customElements || customElements.get('ilny-sign')) return;

  var P = { I: 'M395.2,196.9C397.1,196.7 399.1,197.7 400.5,197.9C410.7,199.8 414.9,202.5 418.9,210.7C427.6,228 416.5,243.7 401.5,247C385.6,250.4 364.6,242.1 356.7,254.3C351.5,262.2 354.5,287 354.5,297.9C354.6,311.2 354.4,324 355.2,337.3C355.6,343.5 354.8,350.4 355.6,356.3C356.2,360.7 355,365.4 355.4,369.4C356.6,379.2 356.8,390.5 356.5,401.3C356,415.8 356.8,429 356.6,442.8C356.5,451.8 355.5,461.1 356.7,470.2C357.4,475.1 358.6,480.8 360.9,484.1C372.5,500.4 408.3,480.9 420.6,499.9C421.5,501.3 422.5,502.7 423.1,504.4C423.3,505.3 423.5,506 423.7,507.1C426.4,518.3 422.2,528.3 415.3,532.8C414.3,533.4 412.8,534.3 411.9,534.6C404.6,537.2 392.9,537.1 383.3,536.3C370.1,535.1 357.8,536.4 345.5,535.4C333.7,534.5 319.4,534.1 306.6,535.4C295.5,536.6 282.6,536.7 271.5,537.4C266.2,537.7 261.4,539 255.6,538C248.2,536.7 241.7,533 238.5,527.3C232.5,516.7 234.4,501 243.4,494.9C245.9,493.2 249.1,492.6 252.4,491.7C269.7,486.3 292,497 301.2,481.9 c 5.9,-9.6 1.4,-34.2 2.5,-47.8 c 0.9,-12 -0.1,-26.6 -0.4,-37.9 c -0.5,-17.2 -0.6,-59 -0.6,-59 c -0.6,-17.7 0.6,-35.9 -0.6,-53.1 c -0.5,-6.9 0.9,-13.1 0,-20 c -0.5,-3.7 -1.4,-7.4 -3.1,-10.1C291.9,242.9 266.4,249.8 252.5,248C245.8,247.2 240.8,243.4 236.8,239.7C231.7,235 228.6,223.8 231.6,214.8 c 0.9,-2.5 1.6,-4.6 3,-6.5 c 3.6,-5.1 9.5,-8.4 17.1,-9.5 c 5.5,-0.7 11,-0.2 16.1,0 c 13.1,0.7 26.4,0.4 39.1,1 c 29.7,1.5 59.2,-0.6 88.3,-3', N: 'm 179.1,592.9 c 2.1,-0.2 3.4,0.7 5,0.6C195.5,593.4 207.2,593.7 218,594C236.2,594.6 274.6,590.4 288.1,598.2C307.2,609.2 312.9,630.3 322.2,651C326.6,660.7 331.2,670.4 335.3,680.7C342.1,698 351.7,714.5 357.3,732.8C359,738.4 362.9,744.6 365.3,750C371.7,764.6 377.3,778.8 383.3,793.3C386.4,800.4 390.6,808 393.3,815.3C395.7,821.4 413.3,859.8 413.3,859.8 c 0,0 -0.2,-11.7 -0.4,-15.2 c -0.3,-11.1 0.2,-20.2 1.1,-31.1 c 0.7,-10.2 0.2,-20.2 0.1,-30 c -0.1,-9.1 0.9,-18.7 0.4,-27.4 c -0.4,-7.4 -1,-17.6 -0.2,-25 c 1.2,-12.8 0.3,-47.3 0.2,-47.8 c -0.6,-7.1 0.4,-15.2 -0.2,-22.3C413.9,657.2 412.5,652.8 410.5,650C402.8,639.5 385.6,644.9 371.1,643.7C362,643.1 355.8,639.9 350.2,635.9C347.7,633.9 344.7,631.1 343.9,627.5C338.2,601.8 357.8,592.5 382.7,594.3 c 4.9,0.4 9.1,-0.4 13.5,0.5 c 0.6,0.1 1.8,0.5 1.8,0.5 c 4.9,-0.7 11.1,0.6 15.9,1.2 c 9.1,1.1 19.3,-0.1 28.1,0.7 c 3,0.3 8.3,-0.3 11.9,-0.9 c 1.5,-0.3 15.7,0.4 21.2,-0.1C488.8,594.8 503,592.5 516.9,594.8C525,596.2 532.2,601.8 535,608.5C541.3,623.8 535,634.1 525.4,641.1C512.1,650.6 483.3,639.6 471.3,650C469.5,651.5 467.9,654.6 467.1,656.8C465.6,661 466.5,668.3 466.8,672.3C467.4,680.4 466,688.3 466.4,697.6 c 0.2,3.3 -0.5,26.1 0,32 c 0.9,11.8 -0.9,23.3 0,35.2 c 0.6,8.6 0,20.4 -0.6,29.2C465.2,801.3 466.6,807.1 466,814.7C464.8,830.7 466,847.3 465.4,862.5C464.9,874.7 468,896.2 464.1,906.4C463.4,908.2 463.2,910 462.7,912C460.4,921 454.6,927.7 448.1,932.7C438.8,939.9 422,942.5 407.1,938.4C396,935.3 386.5,927.1 381.4,917.9C369.6,897.1 359.8,870.9 350.8,847.8C342.7,827.2 332.6,807.4 324.7,786.5C323,782.1 320,777.4 318.3,773C313.7,761 308.5,749.8 303.6,738.3C298.7,726.9 294.7,715.6 289.5,704.8C286.7,698.9 274.4,665.1 270.9,663.9C268.5,672 271.3,682.8 270.8,690.6C269.8,706.3 270.7,725.4 270.5,740.8C269.8,771.4 269.2,798.1 270.5,829C271,844.3 266.7,865.4 273.3,876.7C273.6,877.3 273.7,877.9 274.1,878.3C289.2,895.1 322.6,872.5 336.6,897.9C343.5,910.3 336.5,926.2 326.7,930.5C321.5,932.7 313.8,933.5 307.4,932.9C304.2,932.6 299.7,933.8 296.5,933.2C291.4,932.3 286.2,933 280.3,932.2C269.8,930.6 259.5,930.5 248,930.6C237.1,930.7 228.1,930.8 217.3,930.9C213.5,930.9 209.5,932 205.7,931.5C188.7,929.6 163.3,939 153.4,925.6C149.2,919.9 145.3,909.9 148.8,901C150.6,896.5 151.8,892.9 155.2,890C159.4,886.3 166.2,884.5 173.2,883.6C177.9,883.1 181.9,884.7 186.1,885.1C198.2,886 211.5,883 215.2,875 c 1.6,-3.4 1,-6.9 1.8,-11.7 c 1.4,-11.1 -0.4,-22.7 0.5,-34 c 0.2,-3.1 -0.3,-12.8 -0.3,-15.5 c 0.1,-16 0.8,-24 0.2,-32 c -1.4,-18.5 1.5,-36 0.4,-53.7 c -0.4,-6.5 0.3,-12.6 -0.1,-18.7 c -0.2,-1.4 0,-4.4 0,-4.4 c 0,-12.3 1.2,-25.1 -0.2,-37.3 c -0.6,-5.8 0.4,-11.3 -1,-16.4C210.9,632.4 165.1,653 155.7,634.1C153.8,630.4 150.9,627 149.8,622.1C146.9,607.3 158.1,597.4 168.2,594.2C171.8,593.1 175.7,593.2 179.1,592.9', Y: 'M698.9,595.5C706.3,594.8 716.2,595.7 721.5,598.6C727.9,602.1 730.8,608.3 732.4,616.8C735.1,630.9 725.6,641.1 715.1,644C711.4,645.1 706,644.9 702.7,645.5C697.9,646.2 691.7,643.1 686.8,645.8C686.7,645.9 684.9,647.8 684.7,648.6C684.2,650.5 684.4,653.4 686.2,656C686.6,656.5 696.8,672.9 700.8,680C715.3,705 729.8,729.9 743.7,755C745.6,758.4 746.6,758.9 746.6,758.9 c 0,0 6.4,-8.9 7.3,-10.4 c 9.4,-16.2 19,-32.4 28.6,-48.8 c 4,-6.8 8.5,-13.5 11.8,-21.1 c 0.7,-1.6 11.8,-21.1 12.5,-21.7 c 0.9,-0.7 1.4,-2.4 2,-3.6 c 2.4,-4.9 0.3,-7.3 -4.5,-8.1C800.4,644.6 795.5,645.6 792.4,646.1C788.5,646.6 782.4,645.5 778.6,644.9C764.1,642.9 754.4,628.2 759.5,612.3C761.4,606.4 766.9,600.2 773.1,598.6 c 14.6,-3.9 31.7,0.5 47.5,0.3 c 18.6,-0.3 39.1,-0.1 56.2,-0.1 c 17.9,-0.1 33.8,-3.9 52.1,-1.8C935.9,597.7 941.9,601.8 945.2,606.5C948.1,610.6 949.4,616.8 948.9,623.4C948.6,627.7 944.1,637 943.7,637.6C931.4,653 906.6,642.6 887,647.8 c 0,0 -3,0.3 -4.5,0.7C879.8,649 875.3,651 873.2,652.5C862.3,660.2 854.5,677.5 847.4,689.5C830.9,717.2 812.6,744.1 796.6,772.2C792.8,779.1 781.8,795.8 780.9,797.3C779.1,800.6 776.1,803.6 774.8,807.4C772.8,813.3 774.1,823.9 773.9,831C773.7,844.7 771.9,857.8 773.8,871C774.3,875 776.5,879.5 778.7,882C786.3,890.1 805,885 816.3,885.1C824.7,885.1 832,887.6 836.9,891.3C848.6,900 845.5,917.6 837,927C834.2,930.1 829.9,932.2 826.1,933.3C819.4,933.8 810.1,934.4 806.2,934.1C781.6,931.8 754.8,930 729.8,931.9C723.5,932.3 717.2,931.3 710.4,932.2C700.2,933.5 683.8,935.6 672.5,934.1C667.9,933.5 663,931 660.1,928.6C659.1,927.7 658.5,926.5 657.4,925.8C654.7,924.2 653.5,920.2 652.3,917.1C645,897.9 662.4,883.9 681.7,886.3C693.3,887.8 707,887.5 713.8,881.1 c 6.9,-6.5 5,-18 6,-30.2 c 0.7,-9.9 -0.1,-20.5 0.6,-30 c 0.2,-3.6 0.9,-7.5 0,-10.9C719.6,806.6 717,804.2 715.5,801.5C710,791.4 702.7,782.4 697.2,772.5C687.2,754.6 676.1,737.8 665.2,720.6C659.6,711.6 655,701.7 648.6,693.2C641.9,684.5 636.5,674.3 630.5,664.8C628.8,662.1 627.1,660.2 624.7,656.8C622.5,654.5 619.4,653 617,651.4C613.5,649.1 608.9,646.3 604.2,645.3C583.7,641 556.9,651.3 546.4,635C539.7,624.7 541.6,607.1 550.7,600.6C554.5,597.7 560.1,596.8 565.4,596C576.7,594.2 588.7,597.4 599.8,596.9C633.2,595.2 666.4,598.8 698.9,595.5', R: 'm 904.3,907.3 l 3.6,0 c 4.2,0 6.3,-1.3 6.3,-4.2 c 0,-3.2 -2.2,-4.5 -6.7,-4.5 l -3.2,0 l 0,8.8 zM908.8,893.8C917.4,893.8 921.7,896.8 921.7,902.6C921.7,906.5 919.3,909.5 915.1,910.6 l 6.8,13.5 l -8.3,0 l -5.8,-12.4 l -3.6,0 l 0,12.4 l -7.4,0 l 0,-30.4 l 11.9,0 z m -16.4,-0.7C887.9,897.6 885.4,903.5 885.4,909.4C885.4,915.5 887.8,921.1 892,925.4C896.3,929.8 902.2,932.3 908.2,932.3 c 5.9,0 11.6,-2.5 16.2,-6.7 c 4.2,-4.2 6.7,-9.9 6.7,-15.7 c 0,-6.6 -2.2,-12.1 -6.5,-16.5C920.1,889 914.6,886.6 908.3,886.6C902.1,886.6 896.7,888.9 892.4,893.1 zM927.8,890.4C932.9,895.4 935.5,902.2 935.5,909.5C935.5,917.1 932.7,923.9 927.5,928.9C922.1,934.1 915.3,936.8 908.2,936.8C900.9,936.8 894,933.9 888.8,928.6C883.7,923.3 880.9,916.6 880.9,909.5 c 0,-4.8 1.3,-9.6 4,-14.1 c 4.9,-8.3 13.4,-13.2 23.2,-13.2 c 7.5,0 14.3,2.8 19.6,8.2', H: 'M576.2,196.2C592.9,195.1 608.1,198.4 623.2,207C625.2,208.1 631.7,212 633.3,213.5C635.3,215.3 649.3,226.3 652,229.9C653.4,231.6 666.7,247.6 666.7,247.6 c 0,0 12.7,-13.5 14.9,-15.8C685.4,228.1 689,225.6 691.9,223.5C700,217.4 708.4,211.8 717.7,206.5C724.3,202.7 735.6,199.2 741.6,198.4C743.3,198.1 747.8,197.6 749.8,197.3C772.7,194 802.2,203.2 819,212.9C837.5,223.5 850.2,239.2 860.1,258.9C862.3,263.3 867.2,275 868.2,277.9C873.4,293.4 874.6,313.1 873.1,332.5C870.8,362.7 857.8,393.8 843.9,412.5C841.1,416.3 834.7,427.1 826.9,436.5C801,467.5 762.7,506 724.2,530.4C713.3,537.3 671.9,560 671.9,560 c 0,0 -43.2,-24.1 -50.1,-28.4C578.1,504.5 529.9,466.1 502.9,422.7C493.5,407.6 482.7,392.4 476.5,373.9C473.7,365.4 471.1,358.1 469.1,348.7C464.4,326.4 465.8,300.2 472.1,279.4C474.9,270.2 479.1,260.3 483.1,252.4C497.6,224.2 524.6,205.7 560,198.4 c 5.6,-1.1 11,-1.9 16.2,-2.2Z' };

  /* geometry in SVG user units */
  var HEART_TOP = 196, HEART_H = 364, HEART_BOTTOM = 560;
  var EMPTY = 576;                       // surface below the tip: nothing visible
  var uid = 0;
  var memory = { mode: '', level: 0 };    // carried between page views
  var DESKTOP = '(min-width: 1024px)';

  function reduced() {
    return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function surface(level) {
    if (level == null || level <= 0) return EMPTY;
    if (level >= 1) return HEART_TOP - 30;
    return HEART_BOTTOM - level * HEART_H;
  }
  function flush(el) { return el.getBoundingClientRect().width; }

  // uses the page's heading face (set --ilny-heading-font on the page)
  var FONT = 'var(--ilny-heading-font, sans-serif)';

  var CSS = [
    ':host{display:block;position:relative;width:100%;pointer-events:none;-webkit-user-select:none;user-select:none;',
    '--red:#EE2722;--red-deep:#BF1B18;--glyph:#231F20;--ink:#000;--paper:#fff;--outline:#C9C7C4;',
    '--ease-out:cubic-bezier(.16,1,.3,1);--ease-spring:cubic-bezier(.34,1.56,.64,1);--ease-io:cubic-bezier(.65,0,.25,1)}',
    ':host([hidden]){display:none}',
    '*,*::before,*::after{box-sizing:border-box}',
    '.stage{position:relative;width:100%;aspect-ratio:816/760;margin-inline:auto}',
    '.canvas{position:absolute;left:0;top:0;width:100%;aspect-ratio:816/760;transform-origin:0 0}',
    '.canvas.zooming{transition:transform 1.25s var(--ease-io)}',
    '.canvas.flipping{transition:transform .9s var(--ease-io)}',
    '.stage.from-red .heart-base{fill:var(--red) !important}',
    '.stage.from-red .heart-shadow-wrap,.stage.from-red .heart-outline{opacity:0}',
    /* phones and tablets, questions only: a delicate warm-grey outline */
    '.heart-outline{display:none;fill:none;stroke:var(--outline);stroke-width:4;transition:opacity .6s ease}',
    ':host([full]) .heart-outline{opacity:0}',
    '.stage.from-white .heart-base{fill:var(--paper) !important}',
    'svg{position:relative;display:block;width:100%;height:100%;overflow:visible}',
    /* soft shadow under the white heart (sits exactly on the heart, behind the sign) */
    '.heart-shadow-wrap{position:absolute;left:39.8284%;top:.7895%;width:50.2451%;height:47.8947%;pointer-events:none;transition:opacity .7s ease}',
    /* the shadow is drawn once on its own layer, so wave and beat repaints never re-blur it */
    '.heart-shadow{position:absolute;left:-93.6585%;top:-34.3407%;width:233.9024%;height:262.0879%;background:no-repeat 0 0/100% 100%;transition:opacity 1.2s ease}',
    ':host([full]) .heart-shadow{opacity:0}',
    '.glyph path{fill:var(--glyph)}',
    '.heart{transform-box:fill-box;transform-origin:50% 50%}',
    '.heart-base{fill:var(--paper);transition:fill .4s ease}',
    '.wv-front{fill:var(--red)}',
    '.wv-back{fill:var(--red-deep)}',

    /* overlay that sits exactly on the heart */
    '.heart-box{position:absolute;left:39.8284%;top:.7895%;width:50.2451%;height:47.8947%;container-type:size}',
    '.title-area{position:absolute;inset:0;display:none;text-align:center;color:var(--ink);overflow:hidden}',
    '.fl{width:50%;height:100%}',
    '.fl-l{float:left;shape-outside:polygon(0 0,100% 0,100% 22%,19.6% 22%,18% 25%,16.4% 30%,16% 35%,17% 40%,19% 45%,21.8% 50%,26.2% 55%,31.6% 60%,37% 65%,43.8% 70%,52.6% 75%,62.4% 80%,73% 85%,100% 88%,100% 100%,0 100%)}',
    '.fl-r{float:right;shape-outside:polygon(100% 0,0 0,0 22%,80.4% 22%,82% 25%,83.6% 30%,84% 35%,83% 40%,81% 45%,78.2% 50%,73.8% 55%,68.4% 60%,63% 65%,56.2% 70%,47.4% 75%,37.6% 80%,27% 85%,0 88%,0 100%,100% 100%)}',
    '.title-inner{font-size:22px;line-height:1.14;font-family:' + FONT + '}',
    '::slotted(*){margin:0 !important;font:inherit !important;line-height:inherit !important;color:inherit;letter-spacing:-.012em}',
    '.msg{position:absolute;left:10%;right:10%;top:33%;height:26%;margin:0;display:none;align-items:center;justify-content:center;text-align:center;',
    'font:700 clamp(18px,7.4cqw,46px)/1.06 ' + FONT + ';letter-spacing:-.01em;color:var(--ink);text-wrap:balance}',
    '.msg.out{opacity:0;transition:opacity .25s ease}',

    /* ---------- modes ---------- */
    ':host([mode=static]) .heart-base,:host([mode=deco]) .heart-base{fill:var(--red)}',
    ':host([mode=static]) .liquid-clip,:host([mode=deco]) .liquid-clip,:host([mode=static]) .heart-shadow-wrap,:host([mode=deco]) .heart-shadow-wrap{display:none}',
    ':host([mode=intro]) .liquid{transform:translateY(calc(var(--ilny-tease, 0) * -46px));transition:transform .9s var(--ease-out)}',

    /* mobile & tablet: the full sign, compact and centred */
    '@media (max-width:1023.98px){',
    ' :host([mode=intro]) .stage{max-width:230px}',
    ' :host([mode=quiz]) .stage,:host([mode=result]) .stage{max-width:186px}',
    ' :host([mode=result]) .stage{margin-bottom:20px}',
    ' :host([mode=static]) .stage{max-width:150px;margin-bottom:24px}',
    ' :host([mode=intro]) .heart-base{fill:var(--red)}',
    ' :host([mode=intro]) .stage{margin-top:30px}',
    ' :host([mode=intro]) .liquid-clip{display:none}',
    ' .heart-shadow-wrap{display:none}',   /* small sign at the top: no shadow */
    ' :host([mode=quiz]) .heart-outline,:host([mode=result]) .heart-outline{display:inline}',
    '}',

    /* desktop */
    '@media (min-width:1024px){',
    ' .stage{max-width:min(39vw,700px);margin-inline:auto 0}',
    ' :host([mode=intro]:not([title-overflow])) .title-area{display:block}',
    ' :host([mode=intro][title-overflow]) .heart-base{fill:var(--red)}',
    ' :host([mode=intro][title-overflow]) .heart-shadow-wrap{display:none}',
    ' :host([mode=quiz][rtl]) .stage{max-width:min(31vw,440px)}',
    ' :host([mode=quiz]:not([rtl])) .stage{aspect-ratio:410/364;max-width:min(34vw,82%,620px)}',
    ' :host([mode=quiz]:not([rtl])) .canvas{transform:translate(-79.2683%,-1.5713%) scale(1.990244)}',
    ' :host([mode=quiz]:not([rtl])) .canvas.from-fit{transform:translate(2.3389%,0) scale(.953222)}',
    ' :host([mode=quiz]:not([rtl])) .msg{display:flex}',
    '}',

    /* ---------- motion (only when the user has not asked for less) ---------- */
    '@media (prefers-reduced-motion:no-preference){',
    ' .enter .g-I{animation:ilny-drop .85s var(--ease-out) both}',
    ' .enter .g-N{animation:ilny-rise .85s var(--ease-out) .12s both}',
    ' .enter .g-Y{animation:ilny-rise .85s var(--ease-out) .22s both}',
    ' .enter .g-R{animation:ilny-fade .6s ease .75s both}',
    ' .enter .heart-shadow-wrap{animation:ilny-fade .7s ease .45s both}',
    ' .enter .heart-base{animation:ilny-fade .7s ease .45s both}',
    ' .enter .title-area{animation:ilny-up .8s var(--ease-out) .6s both}',
    ' :host([mode=static]) .enter .heart,:host([mode=deco]) .enter .heart{animation:ilny-pop .9s var(--ease-spring) .3s both,ilny-beat 1.3s ease-in-out 1.35s 2}',
    ' .heart.beat{animation:ilny-beat 1.3s ease-in-out 3}',
    ' .stage.leaving .title-area{animation:ilny-title-out .3s cubic-bezier(.5,0,.75,0) both}',
    ' .stage.title-in .title-area{animation:ilny-up .7s var(--ease-out) .8s both}',
    ' .msg.pop{animation:ilny-msg .75s var(--ease-spring) .3s both}',
    '}',
    '@media (prefers-reduced-motion:no-preference) and (max-width:1023.98px){',
    ' :host([mode=intro]) .enter .heart{animation:ilny-pop .9s var(--ease-spring) .3s both,ilny-beat 1.3s ease-in-out 1.35s 2}',
    '}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none !important;transition:none !important}}',
    '@keyframes ilny-drop{from{transform:translateY(-80px);opacity:0}}',
    '@keyframes ilny-rise{from{transform:translateY(80px);opacity:0}}',
    '@keyframes ilny-fade{from{opacity:0}}',
    '@keyframes ilny-up{from{opacity:0;transform:translateY(12px)}}',
    '@keyframes ilny-pop{0%{transform:scale(.35);opacity:0}55%{transform:scale(1.09);opacity:1}78%{transform:scale(.98)}100%{transform:scale(1)}}',
    '@keyframes ilny-beat{0%,100%{transform:scale(1)}14%{transform:scale(1.075)}28%{transform:scale(.99)}42%{transform:scale(1.05)}64%{transform:scale(1)}}',
    '@keyframes ilny-msg{0%{opacity:0;transform:translateY(14px) scale(.7)}100%{opacity:1;transform:none}}',
    '@keyframes ilny-title-out{to{opacity:0;transform:scale(.9);filter:blur(4px)}}'
  ].join('\n');

  /* the deck's shadow, as written for CSS:
       drop-shadow(-5px 8px 21px rgba(0,0,0,.03)) drop-shadow(-19px 33px 39px rgba(0,0,0,.03))
       drop-shadow(-44px 75px 52px rgba(0,0,0,.02)) drop-shadow(-78px 134px 62px rgba(0,0,0,.01))
       drop-shadow(-122px 209px 68px rgba(0,0,0,0))
     Chrome treats the blur value as the standard deviation, so these are the same chained
     shadows in sign units (x 1.453 = px at the desktop sign size). The last one is fully
     transparent and draws nothing. Only the shadow is kept (the heart itself is cut out).
     It is so soft that it is rendered once, small, to a bitmap and scaled up: no blur work
     happens while anything animates. */
  var SHADOW_K = 816 / 561.6;
  var SHADOW_SVG = (function () {
    var list = [[-5, 8, 21, 0.03], [-19, 33, 39, 0.03], [-44, 75, 52, 0.02], [-78, 134, 62, 0.01]];
    return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="478" viewBox="81 71 959 954" preserveAspectRatio="none">' +
      '<filter id="sh" filterUnits="userSpaceOnUse" x="81" y="71" width="959" height="954" color-interpolation-filters="sRGB">' +
      list.map(function (d) {
        return '<feDropShadow dx="' + (d[0] * SHADOW_K).toFixed(1) + '" dy="' + (d[1] * SHADOW_K).toFixed(1) +
          '" stdDeviation="' + (d[2] * SHADOW_K).toFixed(1) + '" flood-color="#000" flood-opacity="' + d[3] + '"/>';
      }).join('') +
      '<feComposite in2="SourceGraphic" operator="out"/></filter>' +
      '<path fill="#fff" filter="url(#sh)" d="' + P.H + '"/></svg>';
  })();
  var shadowURL = '', shadowWaiting = [];
  function withShadow(cb) {
    if (shadowURL) return cb(shadowURL);
    shadowWaiting.push(cb);
    if (shadowWaiting.length > 1) return;
    var svgURL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SHADOW_SVG);
    var done = function (url) {
      shadowURL = url;
      shadowWaiting.splice(0).forEach(function (f) { f(url); });
    };
    var img = new Image();
    img.onload = function () {
      try {
        var c = document.createElement('canvas');
        c.width = 480; c.height = 478;
        c.getContext('2d').drawImage(img, 0, 0, 480, 478);
        done(c.toDataURL('image/png'));
      } catch (e) { done(svgURL); }
    };
    img.onerror = function () { done(svgURL); };
    img.src = svgURL;
  }

  var TEMPLATE =
    '<style>' + CSS + '</style>' +
    '<div class="stage" part="stage"><div class="canvas">' +
    '<div class="heart-shadow-wrap" aria-hidden="true"><div class="heart-shadow"></div></div>' +
    '<svg viewBox="140 190 816 760" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
    '<defs><path id="__UID__-h" pathLength="1" d="' + P.H + '"/><clipPath id="__UID__-clip"><use href="#__UID__-h"/></clipPath></defs>' +
    '<g class="glyph g-I"><path d="' + P.I + '"/></g>' +
    '<g class="glyph g-N"><path d="' + P.N + '"/></g>' +
    '<g class="glyph g-Y"><path d="' + P.Y + '"/></g>' +
    '<g class="glyph g-R"><path fill-rule="evenodd" d="' + P.R + '"/></g>' +
    '<g class="heart">' +
    '<use class="heart-base" href="#__UID__-h"/>' +
    '<use class="heart-outline" href="#__UID__-h"/>' +
    '<g class="liquid-clip" clip-path="url(#__UID__-clip)"><g class="liquid"><path class="wv-back"/><path class="wv-front"/></g></g>' +
    '</g></svg>' +
    '<div class="heart-box">' +
    '<div class="title-area"><div class="fl fl-l"></div><div class="fl fl-r"></div><div class="title-inner"><slot></slot></div></div>' +
    '<p class="msg"></p>' +
    '</div></div></div>';

  /* ---------- one sign across the intro and the questions ----------
     Between the intro and the first question the page swaps its whole view.
     The app's page transition calls __ilnyPage.leave(el) as a view starts to
     leave; the sign in it hands over where it is on screen and how it looks,
     and the sign in the next view starts from exactly there, so the logo
     never fades or jumps. */
  var handoff = null;
  function routeName() {
    var m = /^#\/([^/?#]*)/.exec(location.hash || '');
    return m ? m[1] : '';
  }
  function takeHandoff(mode) {
    var h = handoff;
    handoff = null;
    if (!h || h.to !== mode || !h.rect || reduced() || performance.now() - h.t > 1200) return null;
    return h;
  }
  var root = document.documentElement, handoffTimer = 0;
  window.__ilnyPage = {
    leave: function (el, dest) {   // dest: optional view name for pages without hash routes
      handoff = null;
      root.classList.remove('ilny-handoff');
      if (reduced() || !el || !el.querySelector) return;
      var sign = el.querySelector('ilny-sign[mode=intro],ilny-sign[mode=quiz]');
      if (!sign || !sign._handOff || !sign.offsetWidth) return;
      var r = routeName(), to = dest || (r === 'quiz' ? 'quiz' : r === '' ? 'intro' : '');
      if (!to || to === sign.getAttribute('mode')) return;
      handoff = sign._handOff(to);
      if (!handoff) return;
      root.classList.add('ilny-handoff');
      clearTimeout(handoffTimer);
      handoffTimer = setTimeout(function () { root.classList.remove('ilny-handoff'); }, 2500);
    },
    entered: function () {
      clearTimeout(handoffTimer);
      root.classList.remove('ilny-handoff');
    }
  };

  /* keep every sign in sync with the page direction (html[dir]) */
  var signs = new Set();
  function syncDir(el) { el.toggleAttribute('rtl', document.documentElement.dir === 'rtl'); }
  if (window.MutationObserver) {
    new MutationObserver(function () { signs.forEach(syncDir); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
  }

  class ILNYSign extends HTMLElement {
    static get observedAttributes() { return ['step', 'total', 'message']; }
  }
  var proto = ILNYSign.prototype;

  proto._init = function () {
    if (this._ready) return;
    this._ready = true;
    this._uid = 'ilny' + (++uid);
    var root = this.attachShadow({ mode: 'open' });
    root.innerHTML = TEMPLATE.replace(/__UID__/g, this._uid);
    var q = function (s) { return root.querySelector(s); };
    this.$stage = q('.stage');
    this.$canvas = q('.canvas');
    this.$heart = q('.heart');
    this.$liquid = q('.liquid');
    this.$wvFront = q('.wv-front');
    this.$wvBack = q('.wv-back');
    this.$msg = q('.msg');
    this.$titleArea = q('.title-area');
    this.$titleInner = q('.title-inner');
    this.$slot = q('slot');
    var shade = q('.heart-shadow');
    withShadow(function (url) { shade.style.backgroundImage = 'url("' + url + '")'; });
  };

  proto.connectedCallback = function () {
    this._init();
    this.disconnectedCallback();
    signs.add(this);
    syncDir(this);
    var mode = this.getAttribute('mode') || 'static';
    var calm = reduced();
    var self = this;
    this.$stage.classList.remove('enter', 'leaving', 'title-in', 'from-red', 'from-white');
    this._setLevel(0, null);
    var h = takeHandoff(mode);

    if (mode === 'quiz') {
      this._enterQuiz(calm, h);
    } else if (mode === 'result') {
      if (!calm) this.$stage.classList.add('enter');
      this._enterResult(calm);
    } else if (h) {
      // back to the intro from the first question: zoom out, headline returns
      this._takeOver(h);
      this.$stage.classList.add('title-in');
      this._setLevel(0, 'rise');
    } else {
      if (!calm) this.$stage.classList.add('enter');
    }

    if (mode === 'intro') {
      this._fit = this._scheduleFit.bind(this);
      if (window.ResizeObserver) {
        this._ro = new ResizeObserver(this._fit);
        this._ro.observe(this.$stage);
      }
      this._mo = new MutationObserver(this._fit);
      this._mo.observe(this, { subtree: true, childList: true, characterData: true });
      this.$slot.addEventListener('slotchange', this._fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(this._fit);
      this._fit();
    }
    memory.mode = mode;
    if (mode !== 'quiz') memory.level = mode === 'intro' ? 0 : 1;
    // the stage's entrance classes are only needed once
    this._t = setTimeout(function () { self.$stage.classList.remove('enter', 'title-in'); }, 4200);
  };

  proto.disconnectedCallback = function () {
    signs.delete(this);
    if (this._ro) this._ro.disconnect();
    if (this._mo) this._mo.disconnect();
    clearTimeout(this._t); clearTimeout(this._t2); clearTimeout(this._t3);
    if (this._w) { cancelAnimationFrame(this._w.raf); this._w.raf = 0; }
    cancelAnimationFrame(this._raf);
    cancelAnimationFrame(this._trk);
    cancelAnimationFrame(this._rafT);
  };

  proto.attributeChangedCallback = function () {
    if (!this._ready || !this.isConnected) return;
    if (this.getAttribute('mode') !== 'quiz') return;
    // step and message arrive as separate attribute writes: batch them
    var self = this;
    if (this._pending) return;
    this._pending = true;
    Promise.resolve().then(function () { self._pending = false; self._quizUpdate(true); });
  };

  proto._target = function () {
    var step = parseFloat(this.getAttribute('step'));
    var total = parseFloat(this.getAttribute('total')) || 10;
    if (!isFinite(step)) return 0;
    return Math.max(0, Math.min(1, step / total));
  };

  /* ---------- the liquid: flat red waves on a gentle spring ----------
     Each answer lifts the level slightly past its mark and swells the waves a
     little, then both settle. Nothing keeps moving once it has settled. */
  var WAVE = { rest: 3, swell: 8, kick: 4.5, slosh: 0.03 };

  proto._wv = function () {
    if (!this._w) this._w = { y: EMPTY, vy: 0, target: EMPTY, amp: WAVE.rest, phase: 0, t0: 0, tilt: 0, tiltAmt: 0, raf: 0, last: 0 };
    return this._w;
  };

  proto._waveDraw = function () {
    var s = this._wv(), f = [], b = [];
    for (var i = 0; i <= 48; i++) {
      var x = 430 + i * 10;
      var w1 = s.amp * (0.62 * Math.sin(x / 34 - s.phase) + 0.38 * Math.sin(x / 19 + s.phase * 1.4));
      var w2 = s.amp * (0.62 * Math.sin(x / 34 - s.phase + 2.1) + 0.38 * Math.sin(x / 23 - s.phase * 1.1));
      var lean = s.tilt * (x - 670);
      f.push(x + ' ' + (s.y + w1 + lean).toFixed(1));
      b.push(x + ' ' + (s.y - 7 + w2 + lean).toFixed(1));
    }
    this.$wvFront.setAttribute('d', 'M' + f.join(' L') + ' L910 640 L430 640Z');
    this.$wvBack.setAttribute('d', 'M' + b.join(' L') + ' L910 640 L430 640Z');
  };

  proto._waveTick = function (now) {
    var s = this._wv(), self = this;
    var span = Math.min(500, now - (s.last || now)), n = Math.max(1, Math.ceil(span / 16.7)), dt = span / 16.7 / n;
    s.last = now;
    for (var it = 0; it < n; it++) this._waveStep(now - span + (it + 1) * span / n, dt);
    this._waveDraw();
    var busy = !!s.pour || Math.abs(s.vy) > 0.02 || Math.abs(s.target - s.y) > 0.3 || Math.abs(s.amp - WAVE.rest) > 0.08 || Math.abs(s.tilt) > 0.0004;
    s.raf = busy ? requestAnimationFrame(function (t) { self._waveTick(t); }) : 0;
    if (!s.raf) s.last = 0;
  };

  proto._waveStep = function (now, dt) {
    var s = this._wv();
    if (!dt) return;
    if (s.pour) {
      var pr = s.pour, p = Math.min(1, (now - pr.t0) / pr.dur);
      s.target = pr.from + (pr.to - pr.from) * (0.5 - 0.5 * Math.cos(Math.PI * p));   // ease in-out
      // the surface swells a little while it pours and calms as it nears the top
      var want = WAVE.rest + (WAVE.swell * 0.7 - WAVE.rest) * Math.sin(Math.PI * Math.min(1, p * 1.15));
      s.amp += (want - s.amp) * 0.06 * dt;
      if (!pr.topped && p >= pr.topAt) { pr.topped = true; if (pr.onTop) pr.onTop(); }
      if (!pr.filled && p >= pr.fullAt) { pr.filled = true; if (pr.onDone) pr.onDone(); }   // looks full from here
      if (p >= 1) s.pour = null;
    } else {
      s.amp += (WAVE.rest - s.amp) * 0.028 * dt;
    }
    s.vy += (s.target - s.y) * 0.05 * dt;
    s.vy *= Math.pow(0.84, dt);
    s.y += s.vy * dt;
    s.phase += 0.075 * dt;
    var since = (now - s.t0) / 1000;
    s.tilt = s.tiltAmt * Math.sin(since * 6.5) * Math.exp(-since * 1.5);
  };

  // level 0..1; how: null = jump there, 'rise' = an answer, 'fill' = the results fill
  proto._setLevel = function (level, how) {
    var s = this._wv(), self = this, to = surface(level), up = to < s.target;
    s.target = to;
    if (!how || reduced()) {
      cancelAnimationFrame(s.raf); s.raf = 0;
      s.y = to; s.vy = 0; s.amp = WAVE.rest; s.tilt = 0;
      this._waveDraw();
      return;
    }
    s.t0 = performance.now();
    s.tiltAmt = WAVE.slosh;
    if (up) {
      s.amp = Math.max(s.amp, how === 'fill' ? WAVE.swell * 0.8 : WAVE.swell);
      if (how === 'rise') s.vy -= WAVE.kick;
    } else {
      s.amp = Math.max(s.amp, WAVE.rest * 1.6);
    }
    if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(function (t) { self._waveTick(t); }); }
  };

  // the leaving sign: report where it is (every frame until it is removed)
  proto._handOff = function (to) {
    var self = this, s = this._wv();
    var base = this.shadowRoot.querySelector('.heart-base');
    var lift = 0;
    try { lift = new DOMMatrixReadOnly(getComputedStyle(this.$liquid).transform).m42 || 0; } catch (e) { lift = 0; }
    var h = {
      from: this.getAttribute('mode'), to: to, t: performance.now(),
      zoomed: this.getAttribute('mode') === 'quiz' && this._zoomActive(),
      red: !/255,\s*255,\s*255/.test(getComputedStyle(base).fill),
      y: s.y + lift
    };
    var track = function () {
      if (!self.isConnected) return;
      var r = self.$canvas.getBoundingClientRect();
      if (r.width) { h.rect = { left: r.left, top: r.top, width: r.width }; h.t = performance.now(); }
      self._trk = requestAnimationFrame(track);
    };
    track();
    if (!h.rect) return null;
    if (h.from === 'intro') this.$stage.classList.add('leaving');   // the headline animates away
    return h;
  };

  // the arriving sign: start exactly where the old one was, then glide home
  proto._takeOver = function (h) {
    var c = this.$canvas, st = this.$stage, self = this;
    var base = this.shadowRoot.querySelector('.heart-base');
    var shade = this.shadowRoot.querySelector('.heart-shadow-wrap');
    var ring = this.shadowRoot.querySelector('.heart-outline');
    var W = c.offsetWidth;
    if (!W) return false;
    var me = st.getBoundingClientRect();
    var mineRed = !/255,\s*255,\s*255/.test(getComputedStyle(base).fill);
    var long = (this.getAttribute('mode') === 'quiz' && this._zoomActive()) || h.zoomed;
    c.classList.remove('zooming', 'flipping', 'from-fit');
    c.style.transition = 'none';
    c.style.transform = 'translate(' + (h.rect.left - me.left).toFixed(2) + 'px,' + (h.rect.top - me.top).toFixed(2) + 'px) scale(' + (h.rect.width / W).toFixed(5) + ')';
    base.style.transition = shade.style.transition = ring.style.transition = 'none';   // start state applies at once
    if (h.red && !mineRed) st.classList.add('from-red');
    if (!h.red && mineRed) st.classList.add('from-white');
    var s = this._wv();
    if (h.y < EMPTY) { s.y = s.target = h.y; s.vy = 0; this._waveDraw(); }
    flush(this);
    void getComputedStyle(base).fill;   // SVG styles resolve lazily: make the start colour count
    void getComputedStyle(shade).opacity;
    void getComputedStyle(ring).opacity;
    cancelAnimationFrame(this._rafT);
    this._rafT = requestAnimationFrame(function () {
      c.style.transition = '';
      c.classList.add(long ? 'zooming' : 'flipping');
      c.style.transform = '';
      base.style.transition = 'fill .7s ease';
      shade.style.transition = ring.style.transition = '';
      st.classList.remove('from-red', 'from-white');
      c.addEventListener('transitionend', function done(e) {
        if (e.target !== c) return;
        c.classList.remove('zooming', 'flipping');
        base.style.transition = '';
        c.removeEventListener('transitionend', done);
      });
    });
    return true;
  };

  // pour up to a level over dur ms, like liquid filling a glass; onTop fires near the end
  proto._pour = function (level, dur, onTop, onDone) {
    var s = this._wv(), self = this;
    var from = Math.min(s.target, HEART_BOTTOM + 4);   // start right at the tip: no invisible lead-in
    s.y = Math.min(s.y, from + 2);
    s.pour = { from: from, to: surface(level), t0: performance.now(), dur: dur, topAt: 0.78, fullAt: 0.88, onTop: onTop, onDone: onDone };
    s.t0 = performance.now();
    s.tiltAmt = WAVE.slosh;
    if (!s.raf) { s.last = 0; s.raf = requestAnimationFrame(function (t) { self._waveTick(t); }); }
  };

  proto._zoomActive = function () {
    return window.matchMedia && matchMedia(DESKTOP).matches && document.documentElement.dir !== 'rtl';
  };

  proto._enterQuiz = function (calm, h) {
    if (h && this._takeOver(h)) { this._quizUpdate(false, 650); return; }
    var from = memory.mode === 'quiz' ? memory.level : 0;
    var zoom = !calm && memory.mode !== 'quiz' && this._zoomActive();
    this._setLevel(from, null);
    if (!calm && !this._zoomActive()) this.$stage.classList.add('enter');
    if (zoom) {
      var c = this.$canvas;
      c.classList.add('from-fit');
      flush(this);
      this._raf = requestAnimationFrame(function () {
        c.classList.add('zooming');
        c.classList.remove('from-fit');
        c.addEventListener('transitionend', function done(e) {
          if (e.target !== c) return;
          c.classList.remove('zooming');
          c.removeEventListener('transitionend', done);
        });
      });
    }
    if (zoom) this.$msg.style.animationDelay = '1.05s';
    this._quizUpdate(false, zoom ? 650 : 120);
  };

  proto._quizUpdate = function (fromAttr, delay) {
    var self = this;
    var target = this._target();
    clearTimeout(this._t2);
    var go = function () {
      if (Math.abs(target - self._level) > 0.0001 || self._level == null) self._setLevel(target, reduced() ? null : 'rise');
      self._level = target;
      self.toggleAttribute('full', target >= 1);   // a full red heart drops its shadow
      memory.level = target;
    };
    if (delay && !reduced()) this._t2 = setTimeout(go, delay); else go();
    // keep the message off the liquid surface: above it while the surface
    // crosses the middle of the heart, centred otherwise
    var sy = 1 - target, c = 0.46;
    if (sy > 0.3 && sy < 0.68) c = Math.max(0.27, (0.16 + sy) / 2);
    this.$msg.style.top = ((c - 0.13) * 100).toFixed(2) + '%';
    this._showMessage(this.getAttribute('message') || '');
  };

  proto._showMessage = function (text) {
    var m = this.$msg;
    if (text === this._msgText) return;
    this._msgText = text;
    clearTimeout(this._t3);
    if (!text) {
      m.classList.remove('pop');
      m.classList.add('out');
      this._t3 = setTimeout(function () { m.textContent = ''; m.classList.remove('out'); }, reduced() ? 0 : 260);
      return;
    }
    m.classList.remove('out', 'pop');
    if (this._shown) m.style.animationDelay = '';
    this._shown = true;
    m.textContent = text;
    flush(this);
    m.classList.add('pop');
  };

  var RESULT_POUR = 3360;   // ms for the results heart to fill (25% quicker than 4200)
  proto._enterResult = function (calm) {
    var self = this;
    this.removeAttribute('full');
    if (calm) { this._setLevel(1, null); this.setAttribute('full', ''); return; }
    this._setLevel(0, null);
    this._t2 = setTimeout(function () {
      self._pour(1, RESULT_POUR,
        function () { self.setAttribute('full', ''); },
        function () { self.$heart.classList.add('beat'); });
    }, 950);
  };

  /* ---------- fit the intro headline inside the heart ---------- */
  var TITLE_SCALE = 0.92;    // a little under the largest size that fits
  var TITLE_LEADING = ['1.26', '1.2', '1.14'];   // roomiest first
  var TITLE_DROP = 0.06;     // sits this much lower than the top of the room (share of the heart's height)
  var TITLE_MID = 0.48;      // short headlines centre here instead
  proto._scheduleFit = function () {
    var self = this;
    cancelAnimationFrame(this._raf);
    this._raf = requestAnimationFrame(function () { self._fitTitle(); });
  };

  proto._fitTitle = function () {
    var area = this.$titleArea, inner = this.$titleInner;
    var nodes = this.$slot.assignedElements ? this.$slot.assignedElements() : [];
    this.removeAttribute('title-overflow');
    if (!nodes.length || getComputedStyle(area).display === 'none') { this._flagOverflow(false); return; }
    var W = area.clientWidth, H = area.clientHeight;
    if (!W || !H) return;
    var limit = H * 0.86;
    var fits = function (fs, pad) {
      inner.style.fontSize = fs + 'px';
      inner.style.paddingTop = pad + 'px';
      return inner.offsetHeight <= limit;
    };
    var minFs = Math.max(16, W * 0.06);
    var lo = minFs, hi = Math.max(lo, W * 0.118), best = 0;
    // sizes are measured at the tight leading, then set with as much air as fits
    inner.style.lineHeight = TITLE_LEADING[TITLE_LEADING.length - 1];
    if (!fits(lo, 0)) {
      inner.style.fontSize = ''; inner.style.paddingTop = ''; inner.style.lineHeight = '';
      this.setAttribute('title-overflow', '');
      this._flagOverflow(true);
      return;
    }
    best = lo;
    for (var i = 0; i < 9; i++) {
      var mid = (lo + hi) / 2;
      if (fits(mid, 0)) { best = mid; lo = mid; } else { hi = mid; }
    }
    var bestMax = best;
    best = Math.max(minFs, Math.floor(best * TITLE_SCALE * 10) / 10);
    // a lone short word on the last line looks broken: prefer a slightly smaller
    // size or a less centred position instead (the text itself is never touched)
    var orphan = function () {
      var rr = document.createRange();
      rr.selectNodeContents(nodes[0]);
      var rs = [].filter.call(rr.getClientRects(), function (x) { return x.width > 1; });
      return rs.length > 1 && rs[rs.length - 1].width < W * 0.25;
    };
    var areaTop = area.getBoundingClientRect().top;
    var place = function (fs, strict, minStep) {
      if (!fits(fs, 0)) return false;
      var r = document.createRange();
      r.selectNodeContents(nodes[0]);
      var rects = r.getClientRects();
      var top = rects.length ? rects[0].top - areaTop : H * 0.22;
      // a little below the top of the room; short blocks sit on the heart's centre
      var want = Math.max(top + H * TITLE_DROP, H * TITLE_MID - (inner.offsetHeight - top) / 2);
      var steps = [1, 0.66, 0.33, 0];
      for (var k = 0; k < steps.length && steps[k] >= (minStep || 0); k++) {
        var pad = top + (want - top) * steps[k];
        if (fits(fs, pad) && (!strict || !orphan())) return true;
      }
      return false;
    };
    // first choice: airy leading and a slightly lower position, giving up a little
    // size for them; then any position; then smaller sizes; then anything
    var done = false, f, n;
    var sweep = function (leads, from, floor, step, minStep) {
      for (n = 0; n < leads.length; n++) {
        inner.style.lineHeight = leads[n];
        for (f = from; f >= Math.max(minFs, floor); f -= step) if (place(f, true, minStep)) return true;
      }
      return false;
    };
    var tight = TITLE_LEADING[TITLE_LEADING.length - 1];
    // (long translations that only break cleanly near the largest size keep that size)
    done = sweep(TITLE_LEADING.slice(0, -1), best, best * 0.94, 0.25, 0.66) ||
           sweep(TITLE_LEADING, best, best * 0.94, 0.25, 0) ||
           sweep([tight], Math.floor(bestMax * 10) / 10, best * 0.8, 0.5, 0);
    if (!done) { inner.style.lineHeight = tight; place(best, false, 0); }
    this._flagOverflow(false);
  };

  proto._flagOverflow = function (on) {
    document.documentElement.classList.toggle('ilny-title-overflow', !!on);
  };

  customElements.define('ilny-sign', ILNYSign);
})();
