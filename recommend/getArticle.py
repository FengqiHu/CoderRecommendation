import sys
import warnings
import pandas as pd
import json
import pickle
import math
import numpy as np
import random
import time
articles = pd.read_csv("./data/article.csv")
userInfos = pd.read_csv("./data/userInfo.csv")
keywordMap_file = open('./data/keywordMap.pickle', 'rb')
keywordMap = pickle.load(keywordMap_file)
# print(sys.argv)
# print(sys.argv[8])
# 最终结果
result = {}
# 计算用户关键词总共有多少个


def countNum(keywords):
    total = 0
    for key in keywords.keys():
        total = total + keywords[key]
    return total

# 用户类


class user:
    userName = ""
    nickName = ""
    Follower = -1
    Viewer = -1
    Rank = -1
    articleNum = -1
    attendTime = ""
    keywrods = ""
    age = -1

    def __init__(self, userName, nickName, Follower, Viewer, Rank, articleNum, attendTime, keywords, age):
        self.userName = userName           # 用户id
        self.nickName = nickName           # 用户昵称
        self.Follower = Follower           # 用户粉丝
        self.Viewer = Viewer               # 主页浏览量
        self.Rank = Rank                   # 排名
        self.articleNum = articleNum       # 文章数量
        self.attendTime = attendTime       # 加入csdn时间
        self.keywords = keywords           # 关键词
        self.age = age                     # 用户年龄
        self.totalNum = countNum(keywords)  # 关键词总数

        # 把信息变成用户类
users = []
for u in userInfos.iterrows():
    u1 = u[1]
    users.append(user(u1["userName"], u1["nickName"], int(u1["Follower"].replace(',', '')), int(u1["Viewer"].replace(
        ',', '')), u1["Rank"], u1["articleNum"], u1["attendTime"], json.loads(u1['keywords']), u1["age"]))

# 余弦相似度


def cosine_distance(v1, v2):
    s = 0
    for i in range(len(v1)):
        x = v1[i]
        y = v2[i]
        common = min(x, y)
        s = s + common
    return s
# 采用粉丝数量、主页浏览量、关键词计算相似度，权重分别为10%,10%,80%，第二个参数是获取的topk的数量，可以自行调整


def user_similarity(user1, topk):
    keywords1 = user1.keywords
    follower1 = user1.Follower
    viewer1 = user1.Viewer
    tuples = []
    for u in users:
        keywords2 = u.keywords
        viewer2 = u.Viewer
        follower2 = u.Follower

        # 暂时先采用一种比较死板的方式进行对比，之后有时间再进行模糊对比
        common_keywords = set(keywords1.keys()) & set(keywords2.keys())
        if not common_keywords:
            #             tuples.append((u,0))
            continue
        v1 = [keywords1[keyword] for keyword in common_keywords]
        v2 = [keywords2[keyword] for keyword in common_keywords]
        common = cosine_distance(v1, v2)
        keywords_similarity = common/math.sqrt(user1.totalNum * u.totalNum)
        follower_similarity = 0 if max(
            follower1, follower2) == 0 else 1 - abs(follower1 - follower2)/max(follower1, follower2)
        viewer_similarity = 0 if max(
            viewer1, viewer2) == 0 else 1 - abs(viewer1 - viewer2)/max(viewer1, viewer2)
        similarity = 0.8*keywords_similarity + 0.1 * \
            follower_similarity + 0.1*viewer_similarity
        tuples.append((u, similarity))
    sorted_tuples = sorted(tuples, key=lambda x: x[1], reverse=True)
    return sorted_tuples[0:topk]


currentUser = user(sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]),
                   int(sys.argv[5]), int(sys.argv[6]), sys.argv[7], json.loads(sys.argv[8]), sys.argv[9])

# 最大相似度的人数，选择5人比较合理
topkNum = 5
# 每次计算currentUser大约耗时0.01
topk = user_similarity(currentUser, topkNum)
userIdxs = [elem[0].userName for elem in topk]
result['recommendUsers'] = userIdxs

keys = []
for u in topk:
    keys.append(list(u[0].keywords.keys()))
# 二维转一维 & 去重
keys = list(set(sum(keys, [])))  # len = 24
# 同时要进行排序
lst = []

for key in keys:
    if key in keywordMap.keys():
        lst.append(keywordMap[key])
articleIdx = list(set(sum(lst, [])))
# print(len(articleIdx))  # len = 40000
# 优化速度
articleIdx = random.sample(articleIdx, 2000)
warnings.filterwarnings("ignore")
relateList = []

start_time = time.time()
# 这一块要花较长时间10
for idx in articleIdx:
    currentArticle = articles.iloc[idx]
    scores = json.loads(currentArticle.scores)
    maxCount = 0
    for key in keys:
        if key in scores.keys():
            maxCount = max(maxCount, scores[key])
#     scores['current'] = maxCount
    currentArticle['current'] = maxCount
#     currentArticle.scores = json.dumps(scores,ensure_ascii=False)
    relateList.append(currentArticle)
end_time = time.time()
# print(end_time-start_time)

sorted_arr = sorted(relateList, key=lambda x: x['current'], reverse=True)

articleIdxs = [elem.articleId for elem in sorted_arr[0:20]]

result["recommendArticles"] = articleIdxs
# print(type(sorted_arr[0]))
print(result)
