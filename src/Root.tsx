import React from 'react';
import {Composition} from 'remotion';
import {EP01, ep01Duration} from './episodes/EP01';
import {EP02, ep02Duration} from './episodes/EP02';
import {EP03, ep03Duration} from './episodes/EP03';
import {EP04, ep04Duration} from './episodes/EP04';
import {EP05, ep05Duration} from './episodes/EP05';
import {EP06, ep06Duration} from './episodes/EP06';
import {EP07, ep07Duration} from './episodes/EP07';
import {EP08, ep08Duration} from './episodes/EP08';
import {EP09, ep09Duration} from './episodes/EP09';
import {EP10, ep10Duration} from './episodes/EP10';
import {EP11, ep11Duration} from './episodes/EP11';
import {EP12, ep12Duration} from './episodes/EP12';
import {Vocab, vocabDuration} from './episodes/Vocab';
import {FPS, H, W} from './theme';
import {Intro, introDuration} from './Intro';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Intro" component={Intro} durationInFrames={introDuration} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari" component={EP01} defaultProps={{lang: 'hi' as const}} durationInFrames={ep01Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-HR" component={EP01} defaultProps={{lang: 'hr' as const}} durationInFrames={ep01Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-UP" component={EP01} defaultProps={{lang: 'up' as const}} durationInFrames={ep01Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-BR" component={EP01} defaultProps={{lang: 'br' as const}} durationInFrames={ep01Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-RJ" component={EP01} defaultProps={{lang: 'rj' as const}} durationInFrames={ep01Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-HP" component={EP01} defaultProps={{lang: 'hp' as const}} durationInFrames={ep01Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-UK" component={EP01} defaultProps={{lang: 'uk' as const}} durationInFrames={ep01Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-MP" component={EP01} defaultProps={{lang: 'mp' as const}} durationInFrames={ep01Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-GJ" component={EP01} defaultProps={{lang: 'gj' as const}} durationInFrames={ep01Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-MH" component={EP01} defaultProps={{lang: 'mh' as const}} durationInFrames={ep01Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-KA" component={EP01} defaultProps={{lang: 'ka' as const}} durationInFrames={ep01Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-KL" component={EP01} defaultProps={{lang: 'kl' as const}} durationInFrames={ep01Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-WB" component={EP01} defaultProps={{lang: 'wb' as const}} durationInFrames={ep01Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-TS" component={EP01} defaultProps={{lang: 'ts' as const}} durationInFrames={ep01Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-AP" component={EP01} defaultProps={{lang: 'ap' as const}} durationInFrames={ep01Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-TN" component={EP01} defaultProps={{lang: 'tn' as const}} durationInFrames={ep01Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP01-Patwari-PA" component={EP01} defaultProps={{lang: 'pa' as const}} durationInFrames={ep01Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units" component={EP02} defaultProps={{lang: 'hi' as const}} durationInFrames={ep02Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-HR" component={EP02} defaultProps={{lang: 'hr' as const}} durationInFrames={ep02Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-UP" component={EP02} defaultProps={{lang: 'up' as const}} durationInFrames={ep02Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-BR" component={EP02} defaultProps={{lang: 'br' as const}} durationInFrames={ep02Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-RJ" component={EP02} defaultProps={{lang: 'rj' as const}} durationInFrames={ep02Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-HP" component={EP02} defaultProps={{lang: 'hp' as const}} durationInFrames={ep02Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-UK" component={EP02} defaultProps={{lang: 'uk' as const}} durationInFrames={ep02Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-MP" component={EP02} defaultProps={{lang: 'mp' as const}} durationInFrames={ep02Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-GJ" component={EP02} defaultProps={{lang: 'gj' as const}} durationInFrames={ep02Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-MH" component={EP02} defaultProps={{lang: 'mh' as const}} durationInFrames={ep02Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-KA" component={EP02} defaultProps={{lang: 'ka' as const}} durationInFrames={ep02Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-KL" component={EP02} defaultProps={{lang: 'kl' as const}} durationInFrames={ep02Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-WB" component={EP02} defaultProps={{lang: 'wb' as const}} durationInFrames={ep02Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-TS" component={EP02} defaultProps={{lang: 'ts' as const}} durationInFrames={ep02Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-AP" component={EP02} defaultProps={{lang: 'ap' as const}} durationInFrames={ep02Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-TN" component={EP02} defaultProps={{lang: 'tn' as const}} durationInFrames={ep02Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP02-Units-PA" component={EP02} defaultProps={{lang: 'pa' as const}} durationInFrames={ep02Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha" component={EP03} defaultProps={{lang: 'hi' as const}} durationInFrames={ep03Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-HR" component={EP03} defaultProps={{lang: 'hr' as const}} durationInFrames={ep03Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-UP" component={EP03} defaultProps={{lang: 'up' as const}} durationInFrames={ep03Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-BR" component={EP03} defaultProps={{lang: 'br' as const}} durationInFrames={ep03Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-RJ" component={EP03} defaultProps={{lang: 'rj' as const}} durationInFrames={ep03Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-HP" component={EP03} defaultProps={{lang: 'hp' as const}} durationInFrames={ep03Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-UK" component={EP03} defaultProps={{lang: 'uk' as const}} durationInFrames={ep03Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-MP" component={EP03} defaultProps={{lang: 'mp' as const}} durationInFrames={ep03Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-GJ" component={EP03} defaultProps={{lang: 'gj' as const}} durationInFrames={ep03Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-MH" component={EP03} defaultProps={{lang: 'mh' as const}} durationInFrames={ep03Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-KA" component={EP03} defaultProps={{lang: 'ka' as const}} durationInFrames={ep03Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-KL" component={EP03} defaultProps={{lang: 'kl' as const}} durationInFrames={ep03Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-WB" component={EP03} defaultProps={{lang: 'wb' as const}} durationInFrames={ep03Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-TS" component={EP03} defaultProps={{lang: 'ts' as const}} durationInFrames={ep03Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-AP" component={EP03} defaultProps={{lang: 'ap' as const}} durationInFrames={ep03Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-TN" component={EP03} defaultProps={{lang: 'tn' as const}} durationInFrames={ep03Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP03-Bigha-PA" component={EP03} defaultProps={{lang: 'pa' as const}} durationInFrames={ep03Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi" component={EP04} defaultProps={{lang: 'hi' as const}} durationInFrames={ep04Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-HR" component={EP04} defaultProps={{lang: 'hr' as const}} durationInFrames={ep04Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-UP" component={EP04} defaultProps={{lang: 'up' as const}} durationInFrames={ep04Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-BR" component={EP04} defaultProps={{lang: 'br' as const}} durationInFrames={ep04Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-RJ" component={EP04} defaultProps={{lang: 'rj' as const}} durationInFrames={ep04Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-HP" component={EP04} defaultProps={{lang: 'hp' as const}} durationInFrames={ep04Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-UK" component={EP04} defaultProps={{lang: 'uk' as const}} durationInFrames={ep04Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-MP" component={EP04} defaultProps={{lang: 'mp' as const}} durationInFrames={ep04Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-GJ" component={EP04} defaultProps={{lang: 'gj' as const}} durationInFrames={ep04Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-MH" component={EP04} defaultProps={{lang: 'mh' as const}} durationInFrames={ep04Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-KA" component={EP04} defaultProps={{lang: 'ka' as const}} durationInFrames={ep04Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-KL" component={EP04} defaultProps={{lang: 'kl' as const}} durationInFrames={ep04Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-WB" component={EP04} defaultProps={{lang: 'wb' as const}} durationInFrames={ep04Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-TS" component={EP04} defaultProps={{lang: 'ts' as const}} durationInFrames={ep04Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-AP" component={EP04} defaultProps={{lang: 'ap' as const}} durationInFrames={ep04Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-TN" component={EP04} defaultProps={{lang: 'tn' as const}} durationInFrames={ep04Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP04-Jamabandi-PA" component={EP04} defaultProps={{lang: 'pa' as const}} durationInFrames={ep04Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra" component={EP05} defaultProps={{lang: 'hi' as const}} durationInFrames={ep05Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-HR" component={EP05} defaultProps={{lang: 'hr' as const}} durationInFrames={ep05Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-UP" component={EP05} defaultProps={{lang: 'up' as const}} durationInFrames={ep05Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-BR" component={EP05} defaultProps={{lang: 'br' as const}} durationInFrames={ep05Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-RJ" component={EP05} defaultProps={{lang: 'rj' as const}} durationInFrames={ep05Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-HP" component={EP05} defaultProps={{lang: 'hp' as const}} durationInFrames={ep05Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-UK" component={EP05} defaultProps={{lang: 'uk' as const}} durationInFrames={ep05Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-MP" component={EP05} defaultProps={{lang: 'mp' as const}} durationInFrames={ep05Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-GJ" component={EP05} defaultProps={{lang: 'gj' as const}} durationInFrames={ep05Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-MH" component={EP05} defaultProps={{lang: 'mh' as const}} durationInFrames={ep05Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-KA" component={EP05} defaultProps={{lang: 'ka' as const}} durationInFrames={ep05Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-KL" component={EP05} defaultProps={{lang: 'kl' as const}} durationInFrames={ep05Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-WB" component={EP05} defaultProps={{lang: 'wb' as const}} durationInFrames={ep05Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-TS" component={EP05} defaultProps={{lang: 'ts' as const}} durationInFrames={ep05Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-AP" component={EP05} defaultProps={{lang: 'ap' as const}} durationInFrames={ep05Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-TN" component={EP05} defaultProps={{lang: 'tn' as const}} durationInFrames={ep05Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP05-Khasra-PA" component={EP05} defaultProps={{lang: 'pa' as const}} durationInFrames={ep05Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra" component={EP06} defaultProps={{lang: 'hi' as const}} durationInFrames={ep06Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-HR" component={EP06} defaultProps={{lang: 'hr' as const}} durationInFrames={ep06Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-UP" component={EP06} defaultProps={{lang: 'up' as const}} durationInFrames={ep06Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-BR" component={EP06} defaultProps={{lang: 'br' as const}} durationInFrames={ep06Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-RJ" component={EP06} defaultProps={{lang: 'rj' as const}} durationInFrames={ep06Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-HP" component={EP06} defaultProps={{lang: 'hp' as const}} durationInFrames={ep06Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-UK" component={EP06} defaultProps={{lang: 'uk' as const}} durationInFrames={ep06Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-MP" component={EP06} defaultProps={{lang: 'mp' as const}} durationInFrames={ep06Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-GJ" component={EP06} defaultProps={{lang: 'gj' as const}} durationInFrames={ep06Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-MH" component={EP06} defaultProps={{lang: 'mh' as const}} durationInFrames={ep06Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-KA" component={EP06} defaultProps={{lang: 'ka' as const}} durationInFrames={ep06Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-KL" component={EP06} defaultProps={{lang: 'kl' as const}} durationInFrames={ep06Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-WB" component={EP06} defaultProps={{lang: 'wb' as const}} durationInFrames={ep06Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-TS" component={EP06} defaultProps={{lang: 'ts' as const}} durationInFrames={ep06Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-AP" component={EP06} defaultProps={{lang: 'ap' as const}} durationInFrames={ep06Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-TN" component={EP06} defaultProps={{lang: 'tn' as const}} durationInFrames={ep06Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP06-Shajra-PA" component={EP06} defaultProps={{lang: 'pa' as const}} durationInFrames={ep06Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari" component={EP07} defaultProps={{lang: 'hi' as const}} durationInFrames={ep07Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-HR" component={EP07} defaultProps={{lang: 'hr' as const}} durationInFrames={ep07Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-UP" component={EP07} defaultProps={{lang: 'up' as const}} durationInFrames={ep07Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-BR" component={EP07} defaultProps={{lang: 'br' as const}} durationInFrames={ep07Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-RJ" component={EP07} defaultProps={{lang: 'rj' as const}} durationInFrames={ep07Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-HP" component={EP07} defaultProps={{lang: 'hp' as const}} durationInFrames={ep07Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-UK" component={EP07} defaultProps={{lang: 'uk' as const}} durationInFrames={ep07Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-MP" component={EP07} defaultProps={{lang: 'mp' as const}} durationInFrames={ep07Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-GJ" component={EP07} defaultProps={{lang: 'gj' as const}} durationInFrames={ep07Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-MH" component={EP07} defaultProps={{lang: 'mh' as const}} durationInFrames={ep07Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-KA" component={EP07} defaultProps={{lang: 'ka' as const}} durationInFrames={ep07Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-KL" component={EP07} defaultProps={{lang: 'kl' as const}} durationInFrames={ep07Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-WB" component={EP07} defaultProps={{lang: 'wb' as const}} durationInFrames={ep07Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-TS" component={EP07} defaultProps={{lang: 'ts' as const}} durationInFrames={ep07Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-AP" component={EP07} defaultProps={{lang: 'ap' as const}} durationInFrames={ep07Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-TN" component={EP07} defaultProps={{lang: 'tn' as const}} durationInFrames={ep07Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP07-Girdawari-PA" component={EP07} defaultProps={{lang: 'pa' as const}} durationInFrames={ep07Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal" component={EP08} defaultProps={{lang: 'hi' as const}} durationInFrames={ep08Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-HR" component={EP08} defaultProps={{lang: 'hr' as const}} durationInFrames={ep08Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-UP" component={EP08} defaultProps={{lang: 'up' as const}} durationInFrames={ep08Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-BR" component={EP08} defaultProps={{lang: 'br' as const}} durationInFrames={ep08Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-RJ" component={EP08} defaultProps={{lang: 'rj' as const}} durationInFrames={ep08Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-HP" component={EP08} defaultProps={{lang: 'hp' as const}} durationInFrames={ep08Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-UK" component={EP08} defaultProps={{lang: 'uk' as const}} durationInFrames={ep08Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-MP" component={EP08} defaultProps={{lang: 'mp' as const}} durationInFrames={ep08Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-GJ" component={EP08} defaultProps={{lang: 'gj' as const}} durationInFrames={ep08Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-MH" component={EP08} defaultProps={{lang: 'mh' as const}} durationInFrames={ep08Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-KA" component={EP08} defaultProps={{lang: 'ka' as const}} durationInFrames={ep08Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-KL" component={EP08} defaultProps={{lang: 'kl' as const}} durationInFrames={ep08Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-WB" component={EP08} defaultProps={{lang: 'wb' as const}} durationInFrames={ep08Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-TS" component={EP08} defaultProps={{lang: 'ts' as const}} durationInFrames={ep08Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-AP" component={EP08} defaultProps={{lang: 'ap' as const}} durationInFrames={ep08Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-TN" component={EP08} defaultProps={{lang: 'tn' as const}} durationInFrames={ep08Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP08-Intkal-PA" component={EP08} defaultProps={{lang: 'pa' as const}} durationInFrames={ep08Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation" component={EP09} defaultProps={{lang: 'hi' as const}} durationInFrames={ep09Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-HR" component={EP09} defaultProps={{lang: 'hr' as const}} durationInFrames={ep09Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-UP" component={EP09} defaultProps={{lang: 'up' as const}} durationInFrames={ep09Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-BR" component={EP09} defaultProps={{lang: 'br' as const}} durationInFrames={ep09Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-RJ" component={EP09} defaultProps={{lang: 'rj' as const}} durationInFrames={ep09Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-HP" component={EP09} defaultProps={{lang: 'hp' as const}} durationInFrames={ep09Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-UK" component={EP09} defaultProps={{lang: 'uk' as const}} durationInFrames={ep09Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-MP" component={EP09} defaultProps={{lang: 'mp' as const}} durationInFrames={ep09Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-GJ" component={EP09} defaultProps={{lang: 'gj' as const}} durationInFrames={ep09Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-MH" component={EP09} defaultProps={{lang: 'mh' as const}} durationInFrames={ep09Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-KA" component={EP09} defaultProps={{lang: 'ka' as const}} durationInFrames={ep09Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-KL" component={EP09} defaultProps={{lang: 'kl' as const}} durationInFrames={ep09Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-WB" component={EP09} defaultProps={{lang: 'wb' as const}} durationInFrames={ep09Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-TS" component={EP09} defaultProps={{lang: 'ts' as const}} durationInFrames={ep09Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-AP" component={EP09} defaultProps={{lang: 'ap' as const}} durationInFrames={ep09Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-TN" component={EP09} defaultProps={{lang: 'tn' as const}} durationInFrames={ep09Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP09-Mutation-PA" component={EP09} defaultProps={{lang: 'pa' as const}} durationInFrames={ep09Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi" component={EP10} defaultProps={{lang: 'hi' as const}} durationInFrames={ep10Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-HR" component={EP10} defaultProps={{lang: 'hr' as const}} durationInFrames={ep10Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-UP" component={EP10} defaultProps={{lang: 'up' as const}} durationInFrames={ep10Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-BR" component={EP10} defaultProps={{lang: 'br' as const}} durationInFrames={ep10Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-RJ" component={EP10} defaultProps={{lang: 'rj' as const}} durationInFrames={ep10Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-HP" component={EP10} defaultProps={{lang: 'hp' as const}} durationInFrames={ep10Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-UK" component={EP10} defaultProps={{lang: 'uk' as const}} durationInFrames={ep10Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-MP" component={EP10} defaultProps={{lang: 'mp' as const}} durationInFrames={ep10Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-GJ" component={EP10} defaultProps={{lang: 'gj' as const}} durationInFrames={ep10Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-MH" component={EP10} defaultProps={{lang: 'mh' as const}} durationInFrames={ep10Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-KA" component={EP10} defaultProps={{lang: 'ka' as const}} durationInFrames={ep10Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-KL" component={EP10} defaultProps={{lang: 'kl' as const}} durationInFrames={ep10Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-WB" component={EP10} defaultProps={{lang: 'wb' as const}} durationInFrames={ep10Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-TS" component={EP10} defaultProps={{lang: 'ts' as const}} durationInFrames={ep10Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-AP" component={EP10} defaultProps={{lang: 'ap' as const}} durationInFrames={ep10Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-TN" component={EP10} defaultProps={{lang: 'tn' as const}} durationInFrames={ep10Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP10-Nishandehi-PA" component={EP10} defaultProps={{lang: 'pa' as const}} durationInFrames={ep10Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes" component={EP11} defaultProps={{lang: 'hi' as const}} durationInFrames={ep11Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-HR" component={EP11} defaultProps={{lang: 'hr' as const}} durationInFrames={ep11Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-UP" component={EP11} defaultProps={{lang: 'up' as const}} durationInFrames={ep11Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-BR" component={EP11} defaultProps={{lang: 'br' as const}} durationInFrames={ep11Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-RJ" component={EP11} defaultProps={{lang: 'rj' as const}} durationInFrames={ep11Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-HP" component={EP11} defaultProps={{lang: 'hp' as const}} durationInFrames={ep11Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-UK" component={EP11} defaultProps={{lang: 'uk' as const}} durationInFrames={ep11Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-MP" component={EP11} defaultProps={{lang: 'mp' as const}} durationInFrames={ep11Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-GJ" component={EP11} defaultProps={{lang: 'gj' as const}} durationInFrames={ep11Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-MH" component={EP11} defaultProps={{lang: 'mh' as const}} durationInFrames={ep11Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-KA" component={EP11} defaultProps={{lang: 'ka' as const}} durationInFrames={ep11Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-KL" component={EP11} defaultProps={{lang: 'kl' as const}} durationInFrames={ep11Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-WB" component={EP11} defaultProps={{lang: 'wb' as const}} durationInFrames={ep11Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-TS" component={EP11} defaultProps={{lang: 'ts' as const}} durationInFrames={ep11Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-AP" component={EP11} defaultProps={{lang: 'ap' as const}} durationInFrames={ep11Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-TN" component={EP11} defaultProps={{lang: 'tn' as const}} durationInFrames={ep11Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP11-LandTypes-PA" component={EP11} defaultProps={{lang: 'pa' as const}} durationInFrames={ep11Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty" component={EP12} defaultProps={{lang: 'hi' as const}} durationInFrames={ep12Duration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-HR" component={EP12} defaultProps={{lang: 'hr' as const}} durationInFrames={ep12Duration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-UP" component={EP12} defaultProps={{lang: 'up' as const}} durationInFrames={ep12Duration('up')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-BR" component={EP12} defaultProps={{lang: 'br' as const}} durationInFrames={ep12Duration('br')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-RJ" component={EP12} defaultProps={{lang: 'rj' as const}} durationInFrames={ep12Duration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-HP" component={EP12} defaultProps={{lang: 'hp' as const}} durationInFrames={ep12Duration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-UK" component={EP12} defaultProps={{lang: 'uk' as const}} durationInFrames={ep12Duration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-MP" component={EP12} defaultProps={{lang: 'mp' as const}} durationInFrames={ep12Duration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-GJ" component={EP12} defaultProps={{lang: 'gj' as const}} durationInFrames={ep12Duration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-MH" component={EP12} defaultProps={{lang: 'mh' as const}} durationInFrames={ep12Duration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-KA" component={EP12} defaultProps={{lang: 'ka' as const}} durationInFrames={ep12Duration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-KL" component={EP12} defaultProps={{lang: 'kl' as const}} durationInFrames={ep12Duration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-WB" component={EP12} defaultProps={{lang: 'wb' as const}} durationInFrames={ep12Duration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-TS" component={EP12} defaultProps={{lang: 'ts' as const}} durationInFrames={ep12Duration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-AP" component={EP12} defaultProps={{lang: 'ap' as const}} durationInFrames={ep12Duration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-TN" component={EP12} defaultProps={{lang: 'tn' as const}} durationInFrames={ep12Duration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="EP12-StampDuty-PA" component={EP12} defaultProps={{lang: 'pa' as const}} durationInFrames={ep12Duration('pa')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words" component={Vocab} defaultProps={{lang: 'hi' as const}} durationInFrames={vocabDuration('hi')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-HR" component={Vocab} defaultProps={{lang: 'hr' as const}} durationInFrames={vocabDuration('hr')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-UP" component={Vocab} defaultProps={{lang: 'up' as const}} durationInFrames={vocabDuration('up')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-BR" component={Vocab} defaultProps={{lang: 'br' as const}} durationInFrames={vocabDuration('br')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-RJ" component={Vocab} defaultProps={{lang: 'rj' as const}} durationInFrames={vocabDuration('rj')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-HP" component={Vocab} defaultProps={{lang: 'hp' as const}} durationInFrames={vocabDuration('hp')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-UK" component={Vocab} defaultProps={{lang: 'uk' as const}} durationInFrames={vocabDuration('uk')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-MP" component={Vocab} defaultProps={{lang: 'mp' as const}} durationInFrames={vocabDuration('mp')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-GJ" component={Vocab} defaultProps={{lang: 'gj' as const}} durationInFrames={vocabDuration('gj')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-MH" component={Vocab} defaultProps={{lang: 'mh' as const}} durationInFrames={vocabDuration('mh')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-KA" component={Vocab} defaultProps={{lang: 'ka' as const}} durationInFrames={vocabDuration('ka')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-KL" component={Vocab} defaultProps={{lang: 'kl' as const}} durationInFrames={vocabDuration('kl')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-WB" component={Vocab} defaultProps={{lang: 'wb' as const}} durationInFrames={vocabDuration('wb')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-TS" component={Vocab} defaultProps={{lang: 'ts' as const}} durationInFrames={vocabDuration('ts')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-AP" component={Vocab} defaultProps={{lang: 'ap' as const}} durationInFrames={vocabDuration('ap')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-TN" component={Vocab} defaultProps={{lang: 'tn' as const}} durationInFrames={vocabDuration('tn')} fps={FPS} width={W} height={H} />
      <Composition id="Vocab-Words-PA" component={Vocab} defaultProps={{lang: 'pa' as const}} durationInFrames={vocabDuration('pa')} fps={FPS} width={W} height={H} />
    </>
  );
};
