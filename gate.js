// 멘트편집스튜디오 인증 게이트 (코드 원문 없음, SHA-256 해시 대조)
(function(){
  var CODES={"1ebffab86ec1181c5443e40e7d239df22e93db21e3e84d9156b5496e0adb2666":7,
"4b9b901045b7a5f34f0b6ededce05b95188f75872927442983a4037f29d55d56":7,
"26a58d8000f4fa12f3c45df6f12a3fa8922c52479fc5a89b07d5d2e685c24567":7,
"72c585831543d13654f8220b587d582df022bebe902d691f3ce23d9fc212bed2":7,
"82007ee763431bd51cc5120925bce406da73c889708057b40094c94f6ef8b4ee":7,
"5477ffd153e707bcbac415784c73f2c3bd60797a7157268a28d8a3bb3374202c":7,
"adbdb4c6e57c996d58222d459c190671661114c47fbfb1930a1d2fbd42fe3f48":7,
"6322162a1bbe7f618f4449f89648e5eca0d1171eb39e79035f6bb7df23ad4811":7,
"0baae8f17e5621572a0183635d9e12c1e5e42c0f749cff4a1a9876543e515478":7,
"59787328c36d514833fdf99494ede7199d5232a2bafa87d9504e5393f25adb96":7,
"47d242daaa0557adc7bac2c1d55445fd0243d15ea3deae566a9c44689a5d9ea3":7,
"88193abea34c798fb02024fdb785f99c87e1991b29d9b88880ceb504d9942e2f":7,
"f1768344af8d20cdfd0fb5af735d9395393755d72b59bd9640cc35b409196ef4":7,
"eb1c8d6027db90f3a00bd82c9990909d6b55368468e304225ed7eaf90695076d":7,
"9b46f347c157bc390ac7e48b153e65462097b4faaf68f8a0f3ee53cce78d5d98":7,
"f125324b3d95d31901a3e9e66588b60fb9146c7a5f3d81d74b0ee5de530439e6":7,
"b5a9f3670a1b8ef396d419d429f20761dda97181870af822a78097895ccd9084":7,
"888ad52c7e17ae33f3464080f5ee13fc812503eca5181c9319cdec7ab9fc2fb2":7,
"c4b907876bebcf74b3383c8eb0f383b836090b75a8c21a9edfe28ce3070a0fb5":7,
"c7c5baf071e3704ddfa6c71c3ccffe8a2170f11781c41ded1bfbf4c4af76f960":7,
"c4b151c6e4d2ca8e4dd139c6336f1f02a1c90598f92afe8a3631f960f9382e95":183,
"f353ed6831c949953ca963035b3647e5334ff67912a830a92577314f1f6c23c9":183,
"591ad6e53834bf25a813c2b8aac70a6ff856fb64e33ecc26cb70877a62f2e692":183,
"44a91f9c1037c16f9568d914dcd8cffe9b2c7fc119b4e648e7aad0643af643ad":183,
"e0711005bc119ec4ba4b91e04124c316165317a6ae707ae12c96b4eaa043caa4":183,
"52b3fddf8e46cb73c3e15d193c228322fd1242dfbf41958cc54bf13998d8f65d":183,
"41de08daa5e8a0c10dac7479e4803d5d6bf16c3cc79fdf0046f74f3d58f41575":183,
"4a80b8e8831c8441cc8dd70628c105085674c213ec43bcf2247955dc32f649c8":183,
"a14794e4c6263ea97a668dc2a71221d666a1e2fca90faefa741f14ab2c85a081":183,
"ba5e927147b6bc99a5d1eefc26c613fba07912fec01bf88d2c099f5c8aba38eb":183,
"27c7b0e970aa902e3b5f35797181b423f53e75b352b4eb59d70c225fb1319904":183,
"1c820d1ef258f89370fc991de4b6d80cd04ef497284dc3702e3af954e3369253":183,
"0401472ff8bf08a0f1b10a64871b24a583695701088601b63fadd05d1faf73b3":183,
"c34212d2f310896d3c315b0a0c3db0c6527547f942f2a38aae32cab23534545c":183,
"b1013fd96fc5bae8c81f8f4fa38bce4a0b6dd090884abcef45d9a73eaf4d794e":183,
"b3f85a08b9d411b706ba6b1afb7a0a430a3234d7e671b5d53164e656786e99a6":183,
"126c7bffc05e38744578ec6258ba5ca66d4a62d95956d34b5eba8a1b65fdd8d6":183,
"c1ea55e91f065ef75cfe9e6d4c94d01ef17167796caeb0d705409559dcdf46f3":183,
"23ef125968ea76fd17f74a9d28c5397a90ca8d32a03d590d9acacc6d9cf38ef2":183,
"11f74b59c8f5d6b96710b5351eb0598da505269ced93af1b7421910f98b31cc5":183,
"7add65a5dbda0993a97ef44b289510975a1f290b29477563f40658e518060796":183,
"8140ddb1528227e1107bbdfe674c24c6af121d3af1b353b1e40887d88d48d227":183,
"c995ca652056f042d469ff929bca5170f3208ee04c96a9b47fdce8382c9633b3":183,
"0528356517ac7da50e493b671a17c4ca3230b3c9491853e2d88b22c9b895e98d":183,
"e346971ac896a0bf984c69fb01831c2658a3b311220ab3182b5229276f0f5f8a":183,
"93e51436ecb4855acdb33f8fcb89175fc5ffa6cdc5d33a4e4b624c6e5906916f":183,
"1dc7f5e3965bb808b58a046e80dfd3b98ba87aa08cf1031ebbef870102431818":183,
"7c8db778fde9dc764793b0455b5ccb57fdcd14ce43dcb566fa4807844e182b1f":183,
"8aedaf8e029457e2e333c68297fc7beeb6cd458ead72daecc5f9b59e17c407bd":183,
"87e104ac8a7009af4fec7c57ce89d06eb06c6f68d50c1133f0accea082c41b44":183,
"0bef6b3732939fa1ebd5b3249051e47dbb5ee04c742b152a02642f2bd60f155c":366,
"005ae74c5f3f504ec64d31a20f829a81a3bb7fc376636cf04adb5e194a62c762":366,
"bb17e7f6a803676c4a077d8c725ff612c4a1628f488694ee5d66ae86fa9ff7b4":366,
"41d174be718383d9f8af1872100bceaef7968cc0931ed947b9c55d2189b7cda5":366,
"f18af6b57168419eb10f498efe8945b3609bbffc1bf828289ffb04fd91c29bf6":366,
"5e4a5769effd30b8ab76f365e7fe1eeb9277160f19ae8fad47cca9495d2e5298":366,
"dcb1f6fb943500f3e24fc6c8e7753f3546c52ce6ddee97739878ca4f3a41aab9":366,
"fb63528b6ecde2e72dcc1dd60f5c6b97f6d837b4a912459c1e9d5e429eb031c0":366,
"3e68178605f0f46483ff8d08f111789d2c1d23a0725defd487156b7c7567ba85":366,
"c794e5efa9dd3a31ea1da012736c67fc1057656cde2df37f6c0706137b920515":366,
"503cf48b000a85ba884f0f4f976ae706c790d98f7e5155be46304c2fc0502795":366,
"14b644882a7083fe2a53a885c05caf2011cff5f10431cdb6d59834cecad21bac":366,
"7bfda913530ceafeb99d1a7600ada99897246575c99bd8d9cfddb06ada34504a":366,
"cd5c84d2052dca4261b6e3564eda0e3f8d848da0dfaaf1d228f0359fdd8d1c7e":366,
"2b0d917fc0f500d69d8a74102a83fd9e24101ff3faf7444ea192f38701aa2d5e":366,
"cb492ac49b1cfe6d8e9a6db8a1beb1c8ad637908ec279da8733d2dd4560ce615":366,
"2046cd559a752eb0094a1e877e587b4e1f646a2458a4077466210975c9461102":366,
"65b577dd6ce249ab9c2aa5a13a2289d0bcce589479307fa79435fd819b356f2d":366,
"89a875f7354e5d1ef0c78d957a3e3c79795f12e0d80c6a2004b0023a4ae089bb":366,
"df43c2d5b30c74beb56c71923b466b185b5177cfd3a667dd7dc9e9c0566618c6":366,
"a623a0daf42c0f184238532169d3dc8f2b470c6a817c1b6faaef42420342e96c":366,
"fe899fc1ed86510fa8e88a8d1b31f9613e7dc23c505336e4f60fbf7aefd8ebb6":366,
"ad124e583dfcb69cac3326037c04e1583d934775d68530a0698a307cac8d248e":366,
"53e88e055df76cdc2afc32d396fb9f932d5a0b4cb5b8d8d3d0028f78e2a624b2":366,
"42afb95307ca29c24e2cd3bf2008418c62ed03ae17a5d81fb472f1531d3d9042":366,
"b331e4b5ffd2305a9425530fa27c6df8b673203ab30f551649ffc7dab1a72e7a":366,
"723187179e9a9791d18fb080e3581b8741566001e052f63bade7435044fa5f80":366,
"6c92758a6c81da44369c036361e797d466d29f3fced9b426c0ea900e12efce0d":366,
"0f719e460a440b862cab3afd82f2f556b958750d648e214cbd37fd883849031e":366,
"f654b42a10e1a207fbf7f6c03775ea9775d5769cc95db816a049eede661a829a":366,
"0c89d9dbcbb604930fa320d30b19171712f9daf334a0f261103849d3baeda1fa":7,
"a508db9d2ffa5525d2b06081e66bc906e9babafc3fa7286c986698e1ba26aee9":7,
"811a9220247b69fc306f718ef164b4f9d4519dbb647468350964ddcb003b9d8b":7};
  var KEY='pls-auth-v1';
  function showGate(msg){
    if(document.getElementById('pls-gate'))return;
    var d=document.createElement('div');d.id='pls-gate';
    d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff8ee;display:flex;align-items:center;justify-content:center;padding:24px;font-family:sans-serif';
    d.innerHTML='<div style="max-width:360px;width:100%;text-align:center;background:#fff;border:1px solid #ead9c2;border-radius:20px;padding:32px 24px;box-shadow:0 8px 30px rgba(0,0,0,.08)">'
      +'<div style="font-size:22px;font-weight:800;margin-bottom:8px">설계사 멘트·편집 스튜디오</div>'
      +'<p style="color:#666;font-size:14px;line-height:1.6;margin:0 0 20px">구매 후 받으신 인증코드를 입력해 주세요.<br>무료체험 코드는 문의해 주세요.</p>'
      +'<input id="pls-code" placeholder="인증코드" autocomplete="off" style="width:100%;box-sizing:border-box;padding:14px;font-size:16px;border:1px solid #ddd;border-radius:12px;text-align:center;text-transform:uppercase">'
      +'<div id="pls-msg" style="color:#c0392b;font-size:13px;min-height:20px;margin:8px 0">'+(msg||'')+'</div>'
      +'<button id="pls-btn" style="width:100%;padding:14px;font-size:16px;font-weight:700;border:0;border-radius:12px;background:#e8833a;color:#fff;cursor:pointer">시작하기</button>'
      +'<p style="color:#999;font-size:12px;margin:16px 0 0">1인 1계정 · 코드 공유 금지</p></div>';
    document.body.appendChild(d);
    document.body.style.overflow='hidden';
    var input=document.getElementById('pls-code');
    function submit(){
      var code=input.value.trim().toUpperCase();
      if(!code){document.getElementById('pls-msg').textContent='인증코드를 입력해 주세요.';return;}
      crypto.subtle.digest('SHA-256',new TextEncoder().encode(code)).then(function(buf){
        var hash=Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,'0')}).join('');
        var days=CODES[hash];
        if(!days){document.getElementById('pls-msg').textContent='인증코드가 맞지 않아요. 다시 확인해 주세요.';return;}
        var now=Date.now();
        try{localStorage.setItem(KEY,JSON.stringify({hash:hash,start:now,days:days}));}catch(e){}
        d.remove();document.body.style.overflow='';
      });
    }
    document.getElementById('pls-btn').addEventListener('click',submit);
    input.addEventListener('keydown',function(e){if(e.key==='Enter')submit();});
    input.focus();
  }
  try{
    var saved=JSON.parse(localStorage.getItem(KEY)||'null');
    if(saved&&CODES[saved.hash]&&Date.now()<saved.start+saved.days*86400000){return;}
    if(saved){showGate('이용 기간이 끝났어요. 새 인증코드를 입력해 주세요.');return;}
  }catch(e){}
  showGate('');
})();
