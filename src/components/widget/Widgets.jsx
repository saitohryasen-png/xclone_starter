import { TwitterShareButton, TwitterTweetEmbed } from 'react-twitter-embed';
import { Search } from '@mui/icons-material';
import React from 'react';
import './Widgets.css';

function Widgets() {
  return (
    <div className='widgets'>
      <div className='widgets_input'>
        <Search className='widgets_searchIcon' />
        <input placeholder='キーワード検索' type='text' />
      </div>
      <div className='widgets_widgetContainer'>
        <h2>いまどうしている？</h2>
        <TwitterTweetEmbed tweetId={'1716358192198975961'} />
        <TwitterShareButton
          url={'https://twitter.com/ariyoshihiroyuki'}
          options={{ text: '#React勉強中', via: 'ariyoshihiroyuki' }}
        />
      </div>
    </div>
  )
}

export default Widgets
