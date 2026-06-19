const contentSections = [
  {
    id: "home",
    title: "首页",
    tags: ["极速赛车", "赛事动态", "首页推荐"],
    description: "平台首页，展示最新赛事与热门内容"
  },
  {
    id: "news",
    title: "新闻中心",
    tags: ["极速赛车", "新闻报道", "赛事公告"],
    description: "极速赛车相关新闻与官方公告"
  },
  {
    id: "events",
    title: "赛事活动",
    tags: ["极速赛车", "赛事日程", "活动报名"],
    description: "极速赛车赛事日程与活动报名通道"
  },
  {
    id: "gallery",
    title: "图集",
    tags: ["极速赛车", "赛车图集", "精彩瞬间"],
    description: "极速赛车精彩图片与视频集锦"
  },
  {
    id: "about",
    title: "关于我们",
    tags: ["极速赛车", "平台介绍", "联系方式"],
    description: "极速赛车平台简介与联系方式"
  }
];

const siteUrl = "https://index-speedracing.com";

const keywordConfig = {
  primary: "极速赛车",
  secondary: ["赛车", "赛事", "速度", "竞技"],
  relatedTerms: ["极速赛车", "赛车文化", "赛事直播", "赛车资讯"]
};

function filterContentByTag(tag) {
  const results = [];
  for (let i = 0; i < contentSections.length; i++) {
    const section = contentSections[i];
    for (let j = 0; j < section.tags.length; j++) {
      if (section.tags[j].toLowerCase().includes(tag.toLowerCase())) {
        results.push(section);
        break;
      }
    }
  }
  return results;
}

function searchSections(query) {
  const lowerQuery = query.toLowerCase();
  const matched = [];
  for (let i = 0; i < contentSections.length; i++) {
    const section = contentSections[i];
    const inTitle = section.title.toLowerCase().includes(lowerQuery);
    const inDesc = section.description.toLowerCase().includes(lowerQuery);
    let inTags = false;
    for (let j = 0; j < section.tags.length; j++) {
      if (section.tags[j].toLowerCase().includes(lowerQuery)) {
        inTags = true;
        break;
      }
    }
    if (inTitle || inDesc || inTags) {
      matched.push(section);
    }
  }
  return matched;
}

function getKeywordInfo() {
  return {
    primary: keywordConfig.primary,
    secondary: keywordConfig.secondary.slice(),
    related: keywordConfig.relatedTerms.slice(),
    sourceUrl: siteUrl
  };
}

function getAllTags() {
  const tagSet = {};
  for (let i = 0; i < contentSections.length; i++) {
    const tags = contentSections[i].tags;
    for (let j = 0; j < tags.length; j++) {
      tagSet[tags[j]] = true;
    }
  }
  return Object.keys(tagSet);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    contentSections,
    siteUrl,
    keywordConfig,
    filterContentByTag,
    searchSections,
    getKeywordInfo,
    getAllTags
  };
}