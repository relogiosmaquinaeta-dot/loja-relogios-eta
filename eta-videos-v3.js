/* ETA — galeria com vídeo por código de produto. Versão 3.0.
   Desativar a tag <script> remove a personalização.
   Não altera preços, produtos ou dados cadastrados. */
(function () {
  'use strict';

  // Mapa de vídeos conferidos por SKU. Não usar aproximação de nomes.
  const VIDEOS = Object.freeze({
  "W7BF85MRS": "12Pz6xGgA9xZbLgmBjrs6-CtBPr3O2GjL",
  "MNTAVUN7B": "134bLLoDsE8ofiD5rMWActf_58Q-6ux7j",
  "VX9LQ9Z9X": "16xzEvC_7WKPJk_Zvz85qH84UJ-7y-Vfz",
  "B2YJKWQ5R": "12MVNvx_THtgLCwPEYDNO7W_8nm7CTRso",
  "PNJ5K58UV": "16L43uuGkbCoS-znT0mIZfYgQPIZg4v4R",
  "5W2P2LHDB": "17RdNXWTqZFLqTx1zXjSTAc13KFH-PN6c",
  "RXLPASQ68": "15mS4KOhGr5JnY3bdpb1wYrpxAqC6AgmK",
  "22K4H2STY": "1220JuRInAdPhuw7PO028QKYPIa0RjssC",
  "JBUVUSWAR": "12JeRF8tYGyTemEP9qscsUrrf1VTkfJAX",
  "Q434ERMVW": "115nBz8mvyClVxUkSYGI5g3weIeP9ccP2",
  "QFEQ7RB2A": "11GYlJkcslaaSbcthIxiaCEpUygJL_ayN",
  "EQ82GB37F": "10teoFjoxdZjtNvN3a9iAiH1eC53t-8cO",
  "WFS77KJPU": "12zMmyXldjBx1_qV9xnz5LIjf78e81Alz",
  "479P6NNN5": "16H-REO4xvPZbee2Hiv3VUpeMjsEdI4Hr",
  "TLZNKQG36": "13jpKAUhHKFheljIEZ_dOMFgUp-PbkrUw",
  "6L33SAGUL": "16WhfM8366UI3eOeqoqKzbhAkBBtyo1ud",
  "QFA5QNYH9": "12fhvPqTRMsLAFml1dIETZn7KWe7oIVlc",
  "ZQCK5G2CN": "11-0dovjhI95h6uJpoMO39IhaUSYNTKVG",
  "TGKKJD5WP": "16BDKzkrp40G2wMQ9fL8FF8DqneUnVgGt",
  "JKF6L8WQG": "15vo-b_U-gsGM55dw6yJ_ksKC6j4pwK0E",
  "W9RFGN922": "12WJt0LtqAUqDjpk4Ha-dJaZceOXfZaid",
  "PCP43BUD8": "178-lulYjMD6kbSyiA4L-EnqUtdWJ1S5S",
  "8W9ZYJS9X": "174sTmhZBgeKmGSkT9h0mDlNxfWtxT9Xi",
  "5QQ4XBU78": "13yaj0tqRZ7mH4tCRVCfNQGx4DQg8i9Gu",
  "ZWXXFS8AB": "12bEiOdhAtNp7ossGWai2ZjzbaruoRc19",
  "JUD9K2FXA": "12Y2ZZXJu52o3QDv8PrUXGIE6FQMkPclj",
  "EUK2MTA46": "14DDeaqFtd4SkZIEXOR1IHoLK6NxF13RI",
  "H8Z5J35EH": "12FpmI9J8Bw6D6GIoXJfyW-rd4H3P4zWg",
  "BLHRZNYST": "120NrSVXLwGV1ZqaPkP4-Zn_qQ8i_CVNR",
  "4KDBL7447": "16uuT6S2JR3jmXFx1ShgwN0uOatF2u8DS",
  "BA35THWYN": "16OfKjG0kU_V45mSZjppmJD933OzOsi5c",
  "PNPJCYCUT": "17aDKYSCNqiwDwrLhOUjQgA5Ov2qz8Egm",
  "GJ2DPJ8EW": "12lQjW4e87jgUT6KxX7XtqIfihNrq2iP1",
  "V73AZ7JPN": "142HGLam-AmMxJEvv4Nf4BYmNTeOX7tUX",
  "T5P5SSRB2": "15zCV7ndcne_Di9nw1ncBJ4Oczh7ZXAap",
  "HLWR9E3YV": "11-f6kVSwuU1hs6qgJrR_Bi8tdQYGaTNW",
  "Q77FTDFB8": "12d56HIWONdZfsfHiRjROIGil2zl2sExv",
  "5LG26LC3C": "16iQbDO6lTiuo-3js3jpCcmCAvs55ZeC7",
  "JAPXWJH2H": "17MiarMgQ4TiGiWqLpnWE6ZF5nfb3ARQI",
  "C66Z7FNS5": "13ZoVxXHGQ-L8fda6dsOmXrb0OJtrZ3ii",
  "VM54L6DGF": "16VZTFPYB2v-2B3w8lEcggAW_ZafsyKRZ",
  "FL8LAQU7A": "13aLi0vEwNi_CZkDERhwYy-Jlr3khNSTH",
  "V25SBWZH4": "16DPuToRwzO5_JpdpJkJrlk5IfoA4fAAE",
  "4M6KGHEK4": "11wCM3hsBthPWLG9rz2KSCVzJ9OV9Kcwc",
  "ZSW3Q84W2": "16Cb7iFU3Z9543Qcmw7bt56c9E9COgG-8",
  "96EJMMEDQ": "12enz0NRUbej6cvvbxUG3B44dTz2R_kVf",
  "SYAQXH7C5": "16Pt-ekbDZvcmrF_P7gqjPzTZSKgAU5qk",
  "6RQSX4TCU": "11QxxVqVFlkTBTKcnrGRa9FT1ODy_mv6e",
  "QWY3S2HUE": "176w7vZLQMGF1cYvCTpsvw8UOTjwDnH6d",
  "8Y3478V35": "11n3FFs6LHcWe7Vbgomz2-oLvH9oyYFsF",
  "H2NVTN3RP": "12tq6yeK22n9JE1aFzIh2ETFpw9n3gSE8",
  "UFT9T93S6": "17Xy0mStTGygAzVYi8rCfJO0aYPo-3I1i",
  "T8YSX63BN": "140EHQm2oAZoCMlTjltT7IhTENYaMs3UU",
  "3ACNLX8BQ": "16mDlKAmSFPOuY7ChQA4WJelDkhhky6Mq",
  "Y433S3A8M": "11LmkTcbON0wajYkt2P0pI9Iy14-UoOIz",
  "67FP2AJ39": "11HP4JmgpY1joROp-igFvk5zWJfs9cxUF",
  "AYZE5QBQK": "17LQEUM4PC81YBI1I-3VXzrTGA5Vwh3a5",
  "H9G7ZZDJL": "116k5Gz400DFbHnS7oezkMrH0OhGz5MPF",
  "3RGVRJLPQ": "16VEor4gycUN8StEweQPt-5aQfBa5ybVE",
  "86ZFLQ5V3": "12TdS0B_S5l-6i5xI3KCIrpFGJ4FV32TR",
  "3EDJCQKXH": "16koBsUdPzJIOKKe5oO437daHgr2FD1PI",
  "TE3GJDAXP": "12kFSEnzo5TmRvR7tRxnmhIH0TokxZrTO",
  "LGENT5XT9": "12O9i87YOSYNS-QF0_yDZIVZ4PGiXWuKK",
  "8CLK35A4R": "14EfrNFOItbe35qYjYrKCMBYTm9WWJj8u",
  "WAKG4HU6W": "16cV5_kIii7w0er8sFVImyoU3Zjwf3jJV",
  "XWT5JC8BJ": "11oix8nBMjlNCjcpDHZPUX-U8sgQNTj61",
  "S57LF3WPX": "11KpklCjUsvSqmYyLIu-A42gTjYotSXBc",
  "T9HJPXH9U": "12rzM4kLELDFVreZ5xwarKMNhvRpz-Rkq",
  "23V995X2P": "12n3rs-OKB_qPCxJcsS5z2sZhCV3xDV1J",
  "VSK22ASQD": "13btVw_Z7tf2N1y4JCxzkE3XGtuYLYk2l",
  "8BA5VP9UK": "15nuxwVtePJYGN9-mjt-5KkgKIZb94NAL",
  "EK3FEGX8S": "146LNEtltU86JfbrJyTmeeV80uCw7K4av",
  "XH5XRSLNC": "15ckvFQBhjkzN_zHutyjVi_W1cho0EiGv",
  "SMDYZMLG2": "11tGNlKocBV97vQrJ6ZB4oo7mytdzXRtX",
  "G5LBSTSP8": "15pH36yVc0Gv8eFnYIBZDlubs_XxHIYhP",
  "ZLUZJ3V6G": "13ydStgMPovznwBaWHPPi7C1eTXNUUriQ",
  "KJJ5WS2F4": "171NrosbIc7GHagauYEgcai0vtY4EsXCP",
  "QW36BFBNK": "12qWGrEOxHiy7RrIhe-8MSxi0mElOqZBM",
  "FYPY6CB5J": "10wMgz9cDNHdNHO1B840l9bAJ_5ONyWp7",
  "3RL9FS338": "12AOrdV4BlNE7T8E74nycaJ81KwiQKgeY",
  "2F6GGGN68": "14ETfiGFRYThet9Z9e6-dkxSpMy2-eo0y",
  "BLV9FHSCV": "15bv25mC3SOwwJIOaldn9X4zvk3q3w7Yy",
  "C8UTVF55A": "1EA-xw5GPXNe4r7R4Pvyke6eNFZ6KVBxy",
  "CB46CSHQ3": "1AZMG2opNOsCwDvWXCE3blnMUSSFhV7rN",
  "XFUPUVT28": "1Ajpt8RXPnHe8bPDDzI-UmBuGkQonduwx",
  "4UN7UDQDC": "1Bsb0DhOk90W0FvfLf_E9gKllYe5uysew",
  "K7YAVAPZ5": "19-xp7tGr8HxQO9kJOQlNZpWiG_sepEiE",
  "WV3F9DBBU": "1AhSLLGht_sJXXoqbwMkjamn7Ia5jEhox",
  "THW4BUHB4": "1EJZYQE8-NA2pA1N1x0WmODXriG-cuVSq",
  "XV4KRX4RW": "1979btwBQTdB1EmAeykjrVfwP9qrmisY7",
  "MW3LTJ8JX": "1B90yZ-ix2JRhrhhvcA7UU84M0aSCda1W",
  "YBQ6GHH2D": "1BitQeOG9813UP4v2X41lDu090lKahapS",
  "ALGSWNEDU": "1DLjN62bIHr2fNSppaglB40581YgPNhzW",
  "2X6LZ7N5A": "1DWAZMYbmJAquxnkYdyKeyDfTwkjUWnaS",
  "PGQN8TSTT": "1C-8E4LMcGlCFHOp3mNxQ8EhQZp9y32xd",
  "FJNB3DCDV": "1DQX815goRIV7QaL2ZReMcf3iKNHCEqhH",
  "464BAJK7Q": "1CE7Hf0E8dNMmgN2Fbh-o3YlAF4Zb7r2B",
  "8DSBD2NBN": "1Dm4uluvlyTbixXxdHIjPDnXZRKgUQejJ",
  "GHQUHV68K": "1EW7qJ65VjjtrAxqNdeNGlAdqtR2r8BDw",
  "NX86RCZYY": "1BiJCMWDTnrf3NtBRobQjqbgmt0FqbPKk",
  "VZ6QCB2M2": "1Ab1MCiE94Jk1ozyoSQDSotXNk4hs-1AI",
  "5R5Q7W33E": "1DLVGnObV7azJbmOkxVe6kSfkkkMAJppr",
  "724YH8RRF": "1B3fcmiohfzsiVNQw8CrHT0sTFHePdT1T",
  "6WJHGRRMQ": "18mbWREyOlvhl7N3pFger-yRwvkftrVoi",
  "QYSJNSWVY": "18m3owtPmyg2FTj8QMyMJNtLoMBGjw2QN",
  "57XF99562": "1BBBERH06_feWLJ1HX8_2mNhtZPYL72xs",
  "EVMNATNZX": "1Ddm6woSebrXR_D1gX0F0g2uzh7_M9jeD",
  "LSLX2EH96": "1ECfkVvp8OK1ZofVGr9g7qzf3POTMckwW",
  "J4EUXDSBJ": "1BplsnIf-clQZN3lr4_4R1LQ-Agn_Gx1x",
  "PRODUTO-RASCUNHO-2024-09-04-00-42-25": "1Bsi60gM8tKqoeHPeGBPclFuwnlzLZ5jT",
  "FAG3QNW3Q": "1B-7MUth1KAUuMMI82sOKqz2ISt2H1Dyg",
  "97N73BBMJ": "1959TQ6ZvMzzVerhLIqxWMs0txURALK9L",
  "35F5DLWBX": "18PnOkfb8c82pjexkzuscYpdkH-et3bvj",
  "4GA3HAXYG": "1Br2ABNDS8S6ggnTdF8bIGtN1nWH_04gH",
  "2XCM3H5A9": "1EJt-VQtsKZ52HWdnYJKOME0DW5S0TY7N",
  "H52JBNPQS": "19-MIjO7Qi1IIJ6lC_DssWu40ph4jlvDZ",
  "73JCKCB95": "18dmJ4IriVPdYd_ipmKGdnSShc-95k5ok",
  "L6Q2VEJ9Z": "1C5XQbggRJ8LF5rNJXl6gm7zXGUjwGYhT",
  "UGFT7R9X6": "1EO0ZwCAy-Y9LQNBwCSLTeFOKg2mvDdxy",
  "8TMMY78Q2": "18YyRgBuj3x1Gz5A40vUeDiaTISwohrFL",
  "RY285WZND": "18tcTPVKfmsejHmuUSd7HQxbZ7dJ0df40",
  "NECXLAPPN": "1BSsMvFe7i8TzztZYaM1momTy18Uj2H1u",
  "ZRAV9T4PK": "1E1LgfoRvePDaF1A0jrb_ZIaJFQCnv1g5",
  "NMMKQ9D68": "18TUcA9olvePzC5g64zrRGSh38vBBSlOz",
  "NSDSM67YV": "1DbyGfRVZArPuK-dtqLWXIFR123a9ff88",
  "NY8PU9QVB": "18KAg_Sc3Onm68uMOJfqkvPU2lyq6GbQn",
  "QVHFBSRS4": "1DtffqNQfR7oKoCoXoZAaT8kTdLKSYu5x",
  "7A8HZLWCM": "1C9Ml4sYmvkkRasSIwrRAo0mCJwXEAM2v",
  "RVDBYP5WR": "1EO1XdDiM7JRIFbptp5n8IJU4zwri_pXQ",
  "ZVBH69RGL": "1BYvR3gfF3eQLnGuHxpJ7bYz-Fz9PBcM6",
  "RV2K27XSM": "1DmGmlkVxCybd1Vj2Nedp1anHft6zhc4I",
  "VUBG9RLK8": "18tf1Y2XbQ2lzl4AumNBQkwEb90hQMVfL",
  "X62MQYZ6C": "18FAcluXLMWPLisaBm4EKcYKNifwEGxSY",
  "BYLKG6SYR": "1AUEdGbi-RMAfkEBV8UDyLz72sAt1zFmG",
  "MCJ6K72PA": "1BvLjifofi99MmFDwttYmsFGP0T3qYdNp",
  "4KK7PM2HA": "1AiaTyg9KhSd2H5M3r1cFPrD6sSqFGmSS",
  "LVJQ23J7F": "1Ax38KjThVKhaWrYnElHUZMx-bZGbtf5Q",
  "QG5G75XZW": "1BEJSuMUvYlpUZmlUd6_S62Ioq1C4IFXN",
  "GNGNFFDKW": "1AlrEXDvjknXhrLtghjX423E4hpi3lOGf",
  "GKMFRFV8C": "1BY1aG38QLY9fkrePiXJQk24NocrohcOw",
  "3QXW9X46G": "1C9QE3ZJJaA9NLiaAdejB_XxSM88KHLGc",
  "62DG5HYX2": "1EKe4BbLFbOCDY9GsYnqdABEOfU2retmJ",
  "M57M4DAVU": "1BL5v7nvQ1yKOA9tLXDAkN_ertYf69F8G",
  "BB75DT6MF": "18j2M62UTrdNe2h5Y24SzrLieGZS1x36y",
  "ULA3P8K7X": "1DSqyrfzt-nbsKegdNwPpa1aIgX1tRkXP",
  "N5Y2JD2AP": "1AO8CS6KV3eGSzWsFxV11s6cBj48xryg4",
  "PDKYUY4JW": "1Au7EXcc0VpJFNsQ7wPnUUwBXoqZK69zr",
  "V4JUCJSJS": "1AzKR1CRoJF63WcbtHD7ckLnkpDkhsBeN",
  "XCT25PRE8": "1AvmOjqla9HZVFkr257_IrBigiE5uX-BH",
  "NF5BR2MVX": "1B63x2YayX1ZUHsizmQ8sxHITBZIBZYkK",
  "6AWKU2A43": "1BHDL1JQfdL17JY7b-FTtcf3koOvKMYVR",
  "A64U68SYR": "1BDReCKC3pNnqekcf5xNY6rmZaep0r822",
  "Z53YQRABL": "1Axeq85PvcZTnfqx0CbDThXy4mYydMvPU",
  "JN9LKX6H5": "1T2V7V6hUZaW1X0LMtTjKR4Mw5nvN4U7l",
  "5C7YYU92M": "1B6bD-YEa9Y7L7DldGz4SyiN-G3sSB9SQ",
  "63YNTAC23": "1GOBskQ_MH9x_X0V2IRpPAWJCUjW500sF",
  "DZ55QSMQR": "1Gd_C1wcpQN6JUZrUR8XBforklVnFJ3B-",
  "V64PT82U5": "1GY1RbzjA2euRP5fq1CaSX5SxYzOz4gEd",
  "Z87JBTZCY": "1Fqf5xPghu60nqN0cWF_O-5aqCvL2ojFF",
  "HG7C3C58E": "1GRG4Mp41YxSLZb_uCwJXzPqBUzjavvcg",
  "S2X4P53CW": "1T-a5_7BlY9zFRg4rnb4FDePpcKRk0Uc4",
  "ZAKWXAM8M": "1G-TFp8-Wupmia7y47dFz9ISr8MXeHCTZ",
  "5BSHDXCX2": "1GhTVwJPj-G7xNftvmt3Yv35SNksoRUAv",
  "DSV9DZ5Z3": "1GKWQ55YB9tI4zzuhdIr1exQQSGUq_AmU",
  "S4CKMZJSR": "1GTmkP7mWGQAgrGOoBt06IEtI2NDU7iBY",
  "DHY37KKEK": "1GGgcadJ8UAwenDNp8c-pyVR0Z7pRsd4_",
  "PZWCLV55F": "1GFxIkki2w_j6bIma_XpkPByDdlvk0Wvp",
  "JYCJFB7FR": "1FzD3R40INgDnZnBojq1NzCajI7g1YF4f",
  "Q46MLCSAX": "1GbWQGFraDHsLtHtjVXTSwkRJ2iGo0_gC",
  "LJ2PKZKFE": "1G39zAI642bLAzGjayFHskrw1CsP7JxuQ",
  "8ZXTMGQVA": "1GR61OD8iVAIFFy8Ci5sXKqJC3cYEQ_2F",
  "7EU4WVR4S": "1GL3MaEuj7q6m5XQxdJjbq_BKsPyTgIDJ",
  "TQJS8A46M": "191uOAsEBlz9ufDmhS1obU8k7w399fppq",
  "3342PPLEL": "19L8Q_b1CSuRhXUxmGL-Ks71THr0T0w_M",
  "3FUNLQMXP": "18qEt8qcBgE-rd1e7MAxwMex8gRtBFkDR",
  "77JADADDC": "19swYGh9rSOMQobtsvdGH7iICGDSAhv9f",
  "9B663FXDZ": "19qWRWIdg1Qo99EfAux6L1-ANhUnZkBQO",
  "UNG6DMXDJ": "19QUDR-z-xgeuJB2fiytVbiuwfw_uULCF",
  "LNX5KFYYQ": "19yjLVsxm5xqfoRtLbUWEuX9oj2mkLqK6",
  "C6AL5BMAS": "19amj8UbZfR78HLsJiAbw6uyn0lpEe87W",
  "V599M7G5M": "19hbWl8iko_SoSn_HMKXcZgIo5VlPVcls",
  "6F23F8BKZ": "19LhR6grizlFSpq6i2yCych-0dkvyg5ip",
  "KB4ZVYNF2": "1A8jboOKxJUF3X10REEivDmfid-XAEKH6",
  "REHXABTLK": "11_OVcpxBMJXSnZDJ4_CJGqWi_1rWvVwH",
  "3J6EKC6FF": "19rEZBJorV6ct4iX8S-okVcum9PXp4jif",
  "MAPNQ7BRS": "19HpQgrOtS_fTLGnxT41U2VnUIhAE9-qO",
  "STXHLJBVS": "1A8J9-2-dAWEV0vfKYWlPi-U8dmI0qW2X",
  "KRS4VL6SX": "194OmQsc_TBP7SsQlmdJJ5li_4ZGAVUqm",
  "KXZVW7HMP": "1A-TLG61d6OJA4NKaF5hN6awD1MGMiXzs",
  "UK49EXBUY": "19e5IIRGuSdjpE82mjt72y9FuN383mSbF",
  "QBW3K3BTU": "19Ve4jLa-ih9nnHb20gGm4f-be24DOyA2",
  "NRCSKYMEB": "19ltlV5DDya619BNeJA23Osj8p7qHcXHJ",
  "43DWJ26J2": "1Eyx8tNtNSAOqMvTUfXby4juHKRKGk7pQ",
  "LA9YV7H35": "1Ep4PLQLdQuNOWQbrNBV__AqXk0AcIUbX",
  "FP3BWH28U": "1Ez8raJYfKPeBVluT77Mr7nv9J74saPR7",
  "4QETJEBDU": "1GpxZVrV1gSWvi377wTvcbHITHG_CnsYC",
  "SNS9VP95J": "1EcvuUG6VvnxIWurt7ZR0RBR58Tc0F8oJ",
  "QCLUG4JV2": "1F7G46-4wnM2YKBvhZzQIQr7rkrUShFBz",
  "3FE5JWFPK": "1F4SAmi6jo1s2ZMkkfyaJqjKCqhglBJ5e",
  "2KVAR66R4": "1EXKyf7lUKpVjOq24fxOuV45Mf5sO2Udx",
  "L6YLKVE9V": "11fUA_dFboTlpvS9VYkCi2AkwVl0pbJQz",
  "6V25MHP89": "1EhO-erSkVcpsZ5zRqEscRboWecrABBw3",
  "N4DG9CLGZ": "1EZwQUGcfooHOo25n1qXGuj-qUeI8ncFF",
  "9L9JVVQSD": "1E_yzxHlvfXSsOGb8A7NKlP78UR8MDQnf",
  "3U8WSYT26": "1Gy19yn_dx1euk5-6K02lEZDpGBHMaGrj",
  "32QMFC6TM": "1HCSCl62Czsaa2Lzfyg0Q_QZ70pFylfiz",
  "P2JNBMYQW": "1EsOay0vADU-txVlL8jQera2F11HngLaD",
  "D33MZQVT6": "1EWlZFkwCwH--ZjJDInG0osLwNdVVYXUz",
  "N6HTM7XWE": "1EhhZr1-ECRSwgOtE88trDhjS1qSHIuU9",
  "HFLR66SC3": "1HPjgqv5AenGsS_OrbRRKSUTermiRm-62",
  "9XFPVW3E9": "1EYM6ry002cs4LiKeygYyuwzec1CA4WK9",
  "9LPWW8AEW": "1Eaputa1R2JP07_BWS63sAeSfX68gHzmF",
  "VFCX3G8PL": "1H4q-clzF6CgpkdbwrDoLxqU1kwQ_5sO7",
  "YGWDSW7BV": "1HHhS7h-1DXGZKBAz0O-gqsLdEcLZINsy",
  "6AKCLYSFX": "1GsDMX38mKDvs1CiFgW1OhLhKb4oqkdG3",
  "YZN43FXDD": "1EoQsmyAsAebcAsNuZOpf-kyqbwNT9Yod",
  "6U8FRV4QN": "1HmbY-lJ4mkvmAJYVcRxNTqbKC7dya2jz",
  "YBFKZGPXZ": "1HcCUHqlDHxegb7zAS89707c_4GIAQB6o",
  "7RQ8ULYCE": "1Edp2NC4YL9H_BjyWeH-8P_VnJl413ahO",
  "3J5KB7PZH": "1Hoe0Rq5UZFcWl-RhT65KGqHQf_SCW2g7",
  "3XUSSU7D6": "1EpisV6qmv04v7vfAEupwY9PMisOXlwtH",
  "8FDW8QDZX": "1EdOnt3gOrWAbbxe2rfjaFam8TISmp_I3",
  "JSB7WBUBE": "1LjcsCAJJo5nipQx6oSu-7sj8NFmSQ3PT",
  "NCWB8SBXD": "1Lmx3qIGaKrBe-8DkMVqpK8lPgBS-heB5",
  "H782ED6T8": "1Lk0RLYCMvOoMSIuSdMCBqqJ4TsYNS6y2",
  "QG94EYLXP": "1M-HhZfNVOdBXvRaZ4AZ0UiXpucOmtaVQ",
  "Z43PZALH2": "1LzpxRNpt_pEWSfDHnezRCghu-cLb1mkZ",
  "BF7CVD8N2": "1T3RPfWwy-zkXKvhr1O42I6KmvYr7KQ9N",
  "45KETMZNC": "1M2ttKnHuDwdD2-1jnkD-Czx0AX94kea0",
  "2TGFFBN8V": "1Ls19ZLcQKuOPHt-3bgOe1Fh6UblPx1y9",
  "255E29URB": "1M5Vzwh253E2UDReTLGTH7FO9QKlakmh_",
  "43QZYLDCM": "1LhPM32l3H5RbtyPqXkoChOwdQ1CV4U33",
  "BLY98S5G5": "1KmlkJK9yDddfwlbgWDrqPmCs26eQa8d1",
  "F787UA2DY": "1KI5r4izg5J8NsXPD8tYRDafsQugc-2jQ",
  "YVPR8R2G3": "1K1LkLBnBm_PutyYixvr3gFOKhOtzsXkp",
  "X7SGM43SF": "1KY87vqvEianu0AhjC7cABzXvXSP9P0Xu",
  "7K3SS8QDZ": "1K_ioyl4KFMn4HDyAXSZzycG7RYGIzXYP",
  "7E55Q4RKZ": "1KwhJUzI8v-hO9IwGMmlC_gsqtLwDDJpN",
  "L2HJXGBY2": "1L1q3w3A3J-okdmnVj57kO75Xod0dfcTD",
  "L2Z5QDAWC": "1KVzJMKMIhiDaC4nrd2rXV3QuU-N5Y9k8",
  "5XU3YJKA3": "1L4XUsKv5wJrdGBX1O6R6oCRUxDTYBVat",
  "BEZS5866W": "1KffL7n-QHyaNH9kPBZkVwKoyWw2TjLDN",
  "XKYDZMRP2": "1L0MVr34qV1YfjhyCbeIdOIi8uZOxzcIT",
  "H2AZTGKNS": "1KjLK8VomABzSZIYoodeXytvOyz1yfJdB",
  "9HM295WVP": "1KGnMMjT2ROItzV3i1_25rkPhjuGbrf52",
  "FHVY9EQHS": "1KVdU8_rHfz0awfvsFlD5M2IIQ_hAWtI2",
  "H4JA9PK78": "11TqNW1FgOLLdrC-3tS9PJdc1G1bB6mD0",
  "NYPZSNZ5U": "1KaP8vYl9lfMNWs2S0k8WR_PbH8rcji3A",
  "ZE29KZ36F": "1KbnvzMb7PIKR5QPktoiPHVtiD9ybBdrH",
  "S9U484LQA": "1Ku8hotGEzqGZNFzML3j-LFaijtiE1TH0",
  "V282HHBYF": "1KSdCx9vP1NgJkmJbzm67jc5ZCFDxGgvr",
  "6ZCXXEYRG": "16-xHrobLNOZB82iIMflm6NiYAXBkSz3w",
  "PMB7WTSFJ": "16NlDsI3GmyFjNaTTg0boOwLw2mpWo2VJ",
  "YW9ABJBR4": "15mnae9lL4CB_9O4XZ2FYTrBU33Au961F",
  "W9TGJBH88": "155LtcolqXW4JThcmykIsLzoaRV0hXiHG",
  "3NM68265E": "15g7q_skhQm36Nkb2cXIJBuGpuXDoQgRT",
  "XVWU4XG8H": "168jBRbkDVwALuR6nIJdTiejTq78SqAEz",
  "FCQA2QSEY": "15qhzhkSM2TGhuUgP0ZJCIjkcI7kkVmP2",
  "V45FZNKGW": "15DDqId4CdnUJSMOM0O6I2q3g9Wb3DW1s",
  "RSS6Q8YQU": "16HrbSi_01N--qvOrMWtoTmqovvfS4l06",
  "CV3SCJVWC": "15z4RlwRoH35AOrsT4_VfRvsbSFGKcSkR",
  "9KKWD33L9": "16bN4turyHoIYdEz4-5tdKKn-xQeyuTyj",
  "ME824KVKF": "166M9r4c4cKFBpmePOD6Axevi_PsbyCEC",
  "CMZTGX9LB": "15EFxQVk1m47vcoTPriNc2Xd5c71CnuCV",
  "WKR2EZXVL": "15dh4OuqXVvjvDrKYFCl9NF9DsnUPAey4",
  "4WKQTD8XV": "15KF8zkkXcszco7MlV7zIpvsWWW_C-HAm",
  "MTF2RKKMR": "16O50-e37UdCgEHxv_vzaBrZEUzSpE49h",
  "M4WWJVFCY": "15GgEeav6zNgJFNlyMHpp8eAs4XMwPxuJ",
  "AEPR4X4EE": "15XsJcvTx10V83gIxn_EwYUayQOz8c3DK",
  "29AZBQER9": "15baizr4y93WZ6jB-pN0rZl6pIuVe0PCW",
  "F6HY4QZS7": "11htQr6DurkXuNgucV0N1mi66yd1yP0YQ",
  "4BV4NQT8H": "16Zdf_D9f1b-ptrT5c-cnHfW6vtQjFsBS",
  "JDRXM29SA": "16V774XoWgzMr21DHPXYLtEf7Hek4xZvz",
  "FLBB4PFFK": "1635PqBJAQFffKj16fi-gh386gzdE09hy",
  "6USX7J662": "164xQ1k4paR0GRrrL2Gs2UXF4hhAhEY5C",
  "CZ7C4Z989": "1Iu6xuc-dlbAGSkS8qqDAgcG_YMf0fbmg",
  "7355ZYXFN": "1GrJF70o3HpAAInBlR15AHWbY9BiBip4g",
  "EN8MHXXGY": "1L-18sFjjKmbHhrkRrgQ129WJia73VigL",
  "X3LDKRGZQ": "1N41n2umsLo4QlWgLUpITCI04pzkhrDpH",
  "LDJ4UPFK9": "1IrX-v_pseKx5uidFEMa8AsqTwHeg0H2c",
  "KCLLVTD4R": "1KJMKYUCwKC5nQPuqgQfqorJjR63W8tvs",
  "QK92G643Y": "1Q63JYPo94kETlRzlE1WuaoHHKQPmhxnG",
  "EXS8PUBHE": "1NoY0ttumaOLjEwOaYthkacZTqSoMsWrd",
  "TSAHHY47C": "1NODQbZIIr9xlwL8AdZxFODckE7vAe51n",
  "Q4K9YCQED": "1Q2KyHEcnD6Suyz6r6dAYWc8iehWpcgbt",
  "29CSA4MXY": "1Hwco-494eKNunFOPqtBQxgjeCFYZjDII",
  "WMNPF4YBQ": "1KnZlgvJCPg7X1_8P-aI0qmmoaw57D1ai",
  "N4KU534B2": "1IjZUomyZqTMtfm_tkMasCtWiKgKvk_Nm",
  "4HTWCWU9T": "1L91rKkIMn7CsBqgP_U9IMCGYgV6-Nhq5",
  "LAP669NLU": "1P8s0nR8WxSQLwI4OmXQARArbUOQlBYjh",
  "K3PJ2SF9R": "1P1Cip7lT9YWuX3GFjT4Q_iplsF3ilqqW",
  "XWLSSR57P": "1Pu3vbOhqJT10YZEW3p7frFx4m39ZIGbE",
  "2UKKM3VG5": "1IRHf8wbn9pw5ve6OQKqm5CUFYl-k0bFv",
  "H7XMQPCLY": "1OGAG-O9epQrZvQ9YEoWYC8E1Od5EZvCa",
  "4TDJV2B8T": "1Ssr-frELmyk8I3R5jMZ0_aKm4ADN4dK6",
  "9VLUN48B2": "1SsOHXlnPUL_IRyZmWxQT6lN0FCvqB-qP",
  "K5ZVEV7XE": "1I_Mn_E0MSfRB9KQMOdV6RgwRufgDmLmb",
  "UYNB253CE": "1K3A1YOyMK7MBPt0Wik6upRi5-wJges3P",
  "BBRX8X46P": "1JHKfj1O6OUMo_O-Rls7wk1g3-sYrF9da",
  "359KCNKNC": "1NyTNqVfREgXNOVKTz9SFDqhmlS0OTlnv",
  "L5NBHMKMV": "1HtQ0gOxCpuDJEEBl3CujuEGga8dykuU9",
  "FC59K55C6": "1Niyq9hb77Ui7rTuG9Qy7Zxis8U7zbh_U",
  "CMW8BRKD9": "1KgTl4JXRijwDPYEHljOJaWMpe_6d_7E8",
  "WWMF7AKRZ": "1QgEbyjxFPl1x4WS2br6M0oU1yCsSCTIK",
  "CQQGXYLTJ": "1OsMLn6-KCO4h1FkipKYUkrdejVTgulOY",
  "T8PV528MY": "1PW0Pr2g0VXeLtwPty9oUOwRYA-wA1cUY",
  "ESW58C7KR": "1Pzeoh6iDO4sNC-yWub19HGU5rSBC7WN2",
  "AU55AGVHB": "1Kls9WsQeCPGIpaIoOcvpvElLiMr44hjm",
  "8SX9SSN9D": "1J80dpGTlN2zONlEF08syQc0ESSI5D5VL",
  "94MEN7D2U": "1QgplwKkxXGoimsZnujTSiXHiEEEhDDeW",
  "BYUHEP3JK": "1I2CCEIpxNZADf6DwjfA2JlvoloXUjgEn",
  "EGLSR756V": "1QAH2GoXDNkUrA0ARyaGZ9NM3YFDO81zb",
  "SY968SZ93": "1OtDh2WC82xENLo3LPQFYgjbq1Y0te6rZ",
  "HHDW8TJBT": "1SvTTkpZFTLuY8YhIUSshH-IE2KBs_Hwo",
  "65RER837S": "1Kj4XIwDdFmpKhNbgENqRokIdS8c9_B2c",
  "6WLNZFTF6": "1Sc62EHHQT2eXlJ2vQGA0yyBZzjJZ_-J5",
  "FJB7X898C": "1OhODwRElVOfR-0NdLjMcKLcf2kMithP3",
  "HNGZVF9PS": "1JhIF9XSmRRrBTgE33ZSrTyGFwigNySIW",
  "G9TU7RTXV": "1NKixD2rFB8elUAZGlCcb2PtkwuBH8jSj",
  "Z6BY5U8ED": "1HubI3NXv3TJfRsMcBt1hch3f-hkucQJk",
  "XLWF5L5N9": "1SW_5bByw0_fG47_K6KvE5ffyc3lb_6y8",
  "JMXATNW9K": "1NWezZE-LL1IsqLRRc5oBPIu-zeeVhNwP",
  "EURQAJGCA": "1N6vDctBGOuah1lo4tUmArZZmpIfaby-X",
  "EXKY4TK45": "1Pj4DctM9u0CQ9mSNAHYkSZGpE0LK8FiF",
  "TARUZZL8L": "1KppsnLXyC7mDYaVD3mrQSUMAYtKfzcfC",
  "9LGK5CZ29": "1IIztXnFhIZh7EdhC8JlfG3OZYX8akRzr",
  "UCR3P7WQR": "1OIucMOxYDQseh8dD_jxoDMX0XTetn_fQ",
  "N3Q93W8ZB": "1KoLH1T3z4HeGZCas4EkzNpIMC3lxcc5F",
  "BKYPPXHM6": "1IZ9ERnEXoNtmSWJ2na7MIACtfP4VlJlM",
  "LGRWZAC4T": "1JjwP9eyDaUXt01CzS1xnMGS-VD7uTmpI",
  "75TZFJZEY": "1KE373Bos5SqzMOCAHTfedljp6zmdoBAJ",
  "Y9CWP7NXV": "1SP1U3dL0X5IqJS3sFs0dd-dcie13ilCa",
  "L7SREWFNS": "1J9ZpxtTwcWsI2Gg_Jy-XE-eHocf6T2P0",
  "VZAYNFDHW": "1PkD85Gok32R6BfcX6itztsQMKdgxq6eV",
  "Z59P9PFVZ": "1KX8BBNQ52ZqgGfW0HF0ovKJut2vF9e2t",
  "8HXCYULJ6": "1Oc9nxtgDyhdEZxpY_zvKu1fmmmL-q0nl",
  "X5N8WPUEA": "1Nw8nbctF8_wblkSXWFLpHNaCfcO8Mvk9",
  "MKJ4C7NAF": "1Jo2KtoFkzw--9h-PuP39pgNQA88WiL20",
  "79S7Z3ZVA": "1Jzxpw6sgGHSW1iuSDU6oequiliPblaVG",
  "895J2AWDU": "1NDvhca7IIDblPUfuK1yTDwQHXeQb0ZHb",
  "LCU4KEWYW": "1JNswfeJmAjSZd39evxTjBUU22kdbyEPz",
  "BDXY3Q5PK": "1OwEitOA4LGPnB9Q3SueLeZyLHsleUo0e",
  "JLF8WFPP4": "1SwbB_Wv8tJO3S5IieBjHuOu0zoSLNTGg",
  "8N96MV86E": "1KrsjewnmiVSDEsKv5sdbttqKz2kIkA2_",
  "KB5VHGHVK": "1J9z5yXC9pxbog3b31GuI4fag_aDq-x31",
  "LMZWVELRB": "1SlYLj88qNmYmKo98ss6A6juAPvZjFVdj",
  "3LTFQP65X": "1PYiHxS6Gt53LzDe3ubv6q3G1MGZjFVUd",
  "WV5ACGSEZ": "1NGWM8ct1iy479I7Pd1mQRxfqhtx1VJpD",
  "T8URXSNBC": "1QD98DS-R9QGBJMkUEyT5z8mDajhHLIlB",
  "RPRAN4VBE": "1IvNi7FYKB08D6UPGInWel1Y-A8B5ppZd",
  "QTSKLN65T": "1PcC2vskhgHkW5BXIzQYVX0l1R2vQzuKg",
  "9SCZZEHAA": "1PrXz0LmPSV33B37fmjU9_9FeJae8fDDI",
  "WVPEFLGMR": "1NR0gfN6ByNf7MMWX2ZsBzs5azlz27QjN",
  "UQ2C4SDU6": "1JJMSeNk0HL60FOX_v217C_AC2xPXpaxG",
  "QAKJVCBW3": "1SWKU6je6Pm0vimZxliwnFqUUqWzkxOBz",
  "6S33XUTBK": "1OMDiQpaU2UDkbnEDwZSec3emQWvXBPNP",
  "M5MYNFM6Y": "1QLONxrFJive5MBfXsUrzq2-ZXHr43uN6",
  "S9VAT2GKS": "1PKJi73FGPZZlWI5CwIX0qWgrtKBcU470",
  "NNNAAM3Z6": "1Ooj1SOgE2ejmqHlPH_25iFF3xzjp_Wzd",
  "KDS4A5Z8Y": "1QMSLqwiYscMwdDIG6Zc_QUghGyLjjz4n",
  "YVK3BR43Z": "1Sz8aDs5bsMOZrTflXVO1gyQbLaKwV0VH",
  "YM56NBQ8G": "1Qdz8PFm2LUzcs-D5UmGQsV5oYbzEcZcc",
  "55TBFW7YM": "1SX6xvDiXbZfV888G0pC6P4fbTCDiVzA6",
  "YGGVL2FHR": "1OSwQ6ktYHyO27SMeCw1s82e08G6LndJl",
  "A22X47ZXR": "1K8-dsAniuZ2W1z3KJ_Zj33pyy0r_ekTe",
  "JCSX77AB8": "1IOIfyX1t5SVE5g2XXmcPPtzBugquKCm1",
  "DUCCRQFMF": "1QKA003VrmRD-vQMPRu-udBX7z9sj6bIZ",
  "8G7QZBUWH": "1SW9l9KELsW6secEi6vThqJ68erep7Kon",
  "LLGKKLXSZ": "1O2Kk6qTJQNVi6zvO7ZnhX5wsTSpLHvSG",
  "FTRM34SXJ": "1PFl6e2W1HF6F8d3NJHnv3m5kT8GQIZNk",
  "NXFRUSQBH": "1IIgnszTAH9dmBHputWMLpxlZ00370WY7",
  "5T8BNS2C3": "1N8Ccl6D1FJiXFrqt-3jeB_3tKs2E3lhL",
  "7TGRFHJFJ": "1NMDn5075b0sqlraTEc_hvDy5o132luUE",
  "YRAAS7GDQ": "1QNm9ETdNSjbfcU2XtVGv6IgP3lwYJluu",
  "GV6V3DTP9": "1Q2IfONIqlD5VyqMuRlPZfH02YKAICtoE",
  "NFCZENAHJ": "1PTrO27X-c-9hUNqZGXKI8mpGBQZJ2BPv",
  "S6XNYNAF5": "1JKr51JA6NxgPvBpeg4Hrt8KoYrWER-0p",
  "MY9CQ5ZN2": "1NrUDeYLpMA6FZV2Bhrfb0uH6_WGHakvi",
  "YV82AKHY6": "1IfslquBfNleWvfp1n464rHGEj4TL1GZC",
  "X7JRFZGDF": "1Ob-eL2KAeQm8TlcIbSnXwVbNar6pFMkP",
  "K37NUFQ9M": "1IuMY7V00X-jBu2Cv3Mzpyt0hCVZOtGDg",
  "HNZXBK5G5": "1K5j9gKuyJuTIBly6n6kiLslKq9R0xbsP",
  "726ZLRRSJ": "1PDHNd5NdjeCy_FLVgJN5ZPMF55EXLUvD",
  "UFYAQRZWW": "1JMW_V00s2l934oXZGqwboZ8S_ndJGXWg",
  "B2NTXA96T": "1JyK8vzljHIOBzT6P-3CFB1VprTpAckpj",
  "3HRW4E99L": "1NsuwCBRTvb5WDUIxynbjRlSJTEZWx0yt",
  "QV8UQKCSR": "1OnD3LcGtHkTrG3vPyF9L5noCWgs39znb",
  "J6ZBWYHAC": "1QB0mhxL03VY4ci2sIilTDByXnUj6KgeC",
  "LV72ZV5WM": "1I6UX4Zd1nMss1F10puXqe0eyrDLei0Dz",
  "A8D2TD6M7": "1LE-Wv54pOXrtfEQVEcXrZm3kImmy7Ht6",
  "B3WWM37QP": "1L-Yz2E--7nsndPzMa-QPoe9d4-SPIZEZ",
  "KJU6DFW7Q": "1O67LoQK2fFT_arJLSsINssid6LxX4oar",
  "KYLZ6MMEK": "1NvCSKztacjeBPmWw5SVvB79mBUJiVHPX",
  "QSUZUG6GX": "1Q0-I_SQQZP5npybz2l8nl6XILPKS6zBo",
  "7AWMKRG74": "1J4f9JrPO9H-jezsy9uNTIgveZU-qDd1V",
  "F8EN58NY4": "1IavP7c8CXHJZmCMyxKZ_QHWYIUTF4hrE",
  "DLA84QCH9": "1I2qkYb8Ery6BicLnZN2fptcKnxNphpvo",
  "PLYRBNA5C": "1VhB97yY9t9GF8V8iGS_l9fzyabI2fnJj",
  "3ZJ495NDB": "1WL26DMjfCmgHG0aehm_4FWDfHOh5C2cP",
  "RFSZAYS2Y": "1Uq3SxIkwDxya4uKmKmuY4W_WzHJLI7QK",
  "FNNJ38DXF": "1TuODGere_b8BzrkO2AZgWemrxBqNCSEF",
  "GLMT4TRD8": "1UcpCUODU-RdAofm0xA1IGlDiW4TscIVi",
  "QJCXLWXEA": "1VE4IYDkE8xswOhpRA7Acv-vq_7vURzWs",
  "N7SQ9WE7G": "1VO1uUx_95xJEiaNCMC6Fnyzb_jINOEPN",
  "5YW9CQAKF": "1VQem6YxCRq7oikCFVW9vTyy7qJdu_9FY",
  "REMYJUYG3": "1Tu3wrwzDskYWl4Mj_PZzeg9MNvqQfHlR",
  "5HJP74A6R": "1UNj7hX0apO6HtzQeLEahNyVHtkk1vE0z",
  "ZJ9NV84G3": "1UG5ne1XeEZj0oJc0TE7z7_Vu9rLWPhqT",
  "TD6JFFCHU": "1VESzxNQmnPBVBU6fDR2id8-3dL1REXFU",
  "SFJ53MD27": "1Ui3yJp8URBtNyCbRZBI3Kbq-nD0va--T",
  "LEYGCVRLU": "1WBH6SHYxPbYRkOIIKpwjzm7HmGnA07xZ",
  "HLB6RQCB9": "1UBtoGDFrgNes0BOFDYHM7UePLd5Y1hFl",
  "P9WV55LBP": "1WC_RDk9FVY_d9kevAeWtNRujRI9AIySO",
  "QUE47JMWA": "1TBXjS7qrVKqi9N18axtHnQ_Sb0UMIfNU",
  "M9BDU2Z6B": "1VXDvN4Q3Js9c0oUcvEo4_RzMeExJuTi4",
  "BKQ6W5TS8": "1WRbSXPm1qCO61ccNd5mrJhYrLcKMh7Si",
  "6FNWLDDSN": "1Tvh9DGSFtWXAH4unA9EfuJYga_vit4ic",
  "N3WHS4HCM": "1VvX11KBY8JTX0PLxD3sO0FhgOffRWaSh",
  "U6ABWETAR": "1USBjRegy_-Nxd54Aq8iZ1vNMj4i8I3H5",
  "47LA79GBL": "1TOJRjqMf_orUQ3K3iV1kEp8J188x6CNm",
  "GNJPPD34V": "1U_oR9ksPYmHaBYEivcBWU-DdhVJ7hCNj",
  "WCB92KLDH": "1U01H3UaCQ10LPdfZagDWgNlyy4Vnei98",
  "5Q8ULNSH6": "1TcB3gqB6NnKiZupJ5RIf-hLKGUESLqpA",
  "WJ79XK7RV": "1Ux4I6GN1H8YbNBx0i3I-1N03FJ6zYgzn",
  "Z7ZU6GC35": "1UALuYP6opWrFynxEawgg-HaATncR6XNL",
  "H2M9V53EH": "1UrDvDD3NDMq2hsXsbBhiIclhBwaNRGti",
  "WBQZ3NT9H": "1UL68GHajG9UyougGlCe6BHpJql9eyfWh",
  "4GZ5ND3UD": "1W5deNabd5JdmYhy0_1gulFQ0xdW9C6Uv",
  "LUVHWG9VG": "1WFd9HS0D8XUjyqSRx9C8P0W6emxxp7c1",
  "4V83GA4RS": "1V4krrkQmtgU2nNLwCG4v3xYbM-_oSitP",
  "CWYFPR6WA": "1TfLHou-igoep86eEE-QrMSf-5PXN7EXT",
  "MBZFJD6UE": "1V3ux_WmEQGzxuHVgGEM-1lAHsV3nobfH",
  "63CJZEYV3": "1WQmfJ2qqLbfd60B6vth0YivkvcKjQF5A",
  "CZN4XSAN8": "1UuDc6Lg_TusKL7lBwy519WW1qdWaFQ_B",
  "NQFD342AC": "1VxE13BxhRTJKH5tHyVW-na1TEsyhV9Cf",
  "3VQDM5JSQ": "1USZWlBP9yI5eWZucZV3im_m3Sr0R0zU3",
  "R98DKJ8ZS": "1Vq93QpIgpbJ9CX1PXUjxP_LlAx5jZhQG",
  "DXHLS25P4": "1WHQzgpVpPfcjVZ2B61nW5ubJnqlod002",
  "PK6GDXTZH": "1T9KgLWDGaKiw1SYnXq3Uv6oAul9U5tL3",
  "5ELMD5DZQ": "1THnyhPsvIOcvc5zCTkwrQDB3gRfGb4Pf"
});
  let attempts = 0;

  function findProductCode() {
    const root = document.querySelector('#corpo');
    const heading = root && root.querySelector('h1');
    if (!heading) return '';
    // Procurar o código junto ao título principal, antes das recomendações.
    // Se houver códigos diferentes no mesmo contêiner, não associar nenhum.
    let section = heading.parentElement;
    while (section && section !== root) {
      const matches = [...(section.textContent || '').matchAll(/C[oó]d(?:igo)?\.?\s*:\s*([a-z0-9_-]+)/gi)];
      const skus = [...new Set(matches.map(m => m[1].toUpperCase()))];
      if (skus.length === 1) return skus[0];
      if (skus.length > 1) return '';
      section = section.parentElement;
    }
    return '';
  }

  function start() {
    if (document.getElementById('eta-video-dialog')) return;
    const gallery = document.querySelector('.galeria-produtos');
    const thumbs = gallery && gallery.querySelector('.thumbs-img');
    if (!gallery || !document.body) {
      if (++attempts < 30) setTimeout(start, 300);
      return;
    }
    const sku = findProductCode();
    if (!sku) {
      if (++attempts < 30) setTimeout(start, 300);
      return;
    }
    if (!Object.prototype.hasOwnProperty.call(VIDEOS, sku)) return;
    const VIDEO = 'https://drive.google.com/file/d/' + VIDEOS[sku] + '/preview';
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.id = 'eta-video-dialog';
    dialog.setAttribute('aria-label', 'Vídeo do produto');

    const style = document.createElement('style');
    style.textContent = `
      .eta-video-ready { position: relative; }
      .eta-video-ready .thumbs-img { position: relative; }
      .eta-video-ready .gallery-video { display: none !important; }
      .eta-video-ready .produto-video { display: none !important; }
      .eta-video-control {
        box-sizing: border-box; cursor: pointer; font: inherit;
        display: flex; align-items: center; justify-content: center;
        border: 1px solid #a6a6a6; border-radius: 4px;
      }
      .eta-video-control:focus-visible { outline: 3px solid #118b57; outline-offset: 3px; }
      .eta-video-thumb {
        position: absolute; top: 114px; left: 0; width: 100%;
        aspect-ratio: 1; flex-direction: column; gap: 8px;
        background: #202020; color: #fff; z-index: 4;
        font-size: 12px; font-weight: 600;
      }
      .eta-video-thumb, .eta-video-mobile-thumb {
        position: relative; isolation: isolate; overflow: hidden;
        background: #202020; color: #fff; flex-direction: column; gap: 5px;
        font-weight: 600; font-size: 12px;
      }
      .eta-video-thumb { position: absolute; }
      .eta-video-thumb .eta-play, .eta-video-mobile-thumb .eta-play {
        font-size: 24px; line-height: 1;
        display: grid; place-items: center; width: 39px; height: 39px;
        border-radius: 50%; background: #0009;
      }
      .eta-thumb-photo {
        position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: cover; z-index: -2; pointer-events: none;
      }
      .eta-video-thumb::after, .eta-video-mobile-thumb::after {
        content: ''; position: absolute; inset: 0; z-index: -1;
        background: rgba(0,0,0,.35); pointer-events: none;
      }
      .eta-video-mobile-row { display: none; }
      .eta-video-mobile-row.eta-video-desktop-fallback {
        display: flex; align-items: center; gap: 12px; width: 100%;
        margin: 10px 0 14px; clear: both;
      }
      .eta-video-mobile-thumb { width: 84px; height: 84px; flex: 0 0 84px; }
      .eta-video-mobile-caption { font-size: 13px; color: #333; }

      .eta-video-top {
        position: absolute; top: 6px; right: 8px; z-index: 5;
        padding: 8px 12px; gap: 7px; background: #fff; color: #202020;
        font-size: 13px; box-shadow: 0 1px 6px #0002;
      }
      .eta-video-top .eta-play { color: #118b57; }
      #eta-video-dialog {
        position: fixed !important; inset: 0 !important; margin: auto !important;
        box-sizing: border-box; padding: 0; border: 0; border-radius: 12px;
        width: min(92vw, 440px); height: fit-content; max-width: 92vw; max-height: 94vh;
        background: #181818; color: white; overflow: auto;
      }
      #eta-video-dialog::backdrop { background: rgba(0,0,0,.8); }
      .eta-video-header {
        display:flex; justify-content:space-between; align-items:center;
        padding: 10px 14px; font: 600 14px system-ui,sans-serif;
      }
      .eta-video-close {
        color: #fff; background: transparent; border: 0; font-size: 25px;
        line-height: 1; cursor: pointer; padding: 5px 9px;
      }
      .eta-video-frame {
        display: block; width: 100%; height: min(70vh, 690px);
        border: 0; background: #000;
      }
      .eta-video-link {
        display: block; padding: 12px; color: #fff !important;
        text-align: center; font-size: 13px; text-decoration: underline;
      }
      @media (max-width: 991px) {
        .eta-video-thumb { display: none !important; }
        .eta-video-mobile-row {
          display: flex !important; align-items: center; gap: 12px;
          box-sizing: border-box; width: 100%; margin: 10px 0 14px;
          padding: 0 4px; clear: both;
        }
        .eta-video-top { top: 8px; right: 8px; }
      }
    `;

    const header = document.createElement('div');
    header.className = 'eta-video-header';
    const title = document.createElement('span');
    title.textContent = 'Vídeo do produto';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'eta-video-close';
    close.setAttribute('aria-label', 'Fechar vídeo');
    close.textContent = '×';
    header.append(title, close);

    const player = document.createElement('div');
    const link = document.createElement('a');
    link.className = 'eta-video-link';
    link.href = VIDEO;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir vídeo em outra aba';
    dialog.append(header, player, link);

    let opener;
    function openVideo(event) {
      opener = event.currentTarget;
      if (dialog.open) return;
      const frame = document.createElement('iframe');
      frame.className = 'eta-video-frame';
      frame.title = 'Vídeo do produto';
      frame.src = VIDEO;
      frame.allow = 'autoplay; fullscreen';
      frame.allowFullscreen = true;
      player.replaceChildren(frame);
      dialog.showModal();
      close.focus();
    }

    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      player.replaceChildren(); // interrompe o vídeo
      if (opener) opener.focus();
    });

    // Reaproveitar a foto da galeria como capa visual: não carrega o vídeo até o clique.
    const productPhoto = gallery.querySelector('.miniaturas img, .produto-thumbs img') ||
      gallery.querySelector('.produtos-img img');
    const photoSrc = productPhoto && (productPhoto.getAttribute('src') || productPhoto.currentSrc);

    function button(className, label, photo) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'eta-video-control ' + className;
      b.setAttribute('aria-label', 'Assistir ao vídeo do produto');
      if (photo && photoSrc) {
        const img = document.createElement('img');
        img.className = 'eta-thumb-photo';
        img.alt = '';
        img.src = photoSrc;
        img.setAttribute('aria-hidden', 'true');
        b.append(img);
      }
      const icon = document.createElement('span');
      icon.className = 'eta-play';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '▶';
      const caption = document.createElement('span');
      caption.textContent = label;
      b.append(icon, caption);
      b.addEventListener('click', openVideo);
      return b;
    }

    document.head.append(style);
    document.body.append(dialog);
    const realThumbs = thumbs ? thumbs.querySelectorAll('.miniaturas > li:not(.splide__slide--clone)') : [];
    const useDesktopThumb = !!thumbs && realThumbs.length === 1;
    if (useDesktopThumb) {
      const desktopButton = button('eta-video-thumb', 'Ver vídeo', true);
      thumbs.append(desktopButton);
      // Posicionar a capa logo depois da primeira miniatura do produto com uma foto.
      const first = thumbs.querySelector('.miniaturas li, .produto-thumbs li');
      function alignThumb() {
        if (!first) return;
        const bounds = thumbs.getBoundingClientRect();
        const photo = first.getBoundingClientRect();
        if (bounds.width && photo.height) {
          desktopButton.style.top = Math.round(photo.bottom - bounds.top + 6) + 'px';
        }
      }
      alignThumb();
      window.addEventListener('resize', alignThumb, { passive: true });
      window.addEventListener('load', alignThumb, { once: true });
    }
    // A galeria do tema esconde a coluna de miniaturas no celular.
    // Criar uma miniatura independente imediatamente abaixo da galeria.
    const mobileRow = document.createElement('div');
    mobileRow.className = 'eta-video-mobile-row' + (useDesktopThumb ? '' : ' eta-video-desktop-fallback');
    const mobileCaption = document.createElement('span');
    mobileCaption.className = 'eta-video-mobile-caption';
    mobileCaption.textContent = 'Assista ao vídeo do produto';
    mobileRow.append(button('eta-video-mobile-thumb', 'Vídeo', true), mobileCaption);
    gallery.insertAdjacentElement('afterend', mobileRow);
    gallery.append(button('eta-video-top', 'Vídeo'));
    gallery.classList.add('eta-video-ready');

    // Esconde somente o iframe com a mesma URL. Não altera o cadastro.
    const existing = document.querySelectorAll('#descricao iframe');
    existing.forEach(frame => {
      if (frame.getAttribute('src') !== VIDEO) return;
      const wrapper = frame.parentElement;
      if (wrapper && wrapper.tagName === 'DIV' && wrapper.children.length === 1 &&
          !wrapper.textContent.trim() && wrapper.id !== 'descricao') {
        wrapper.hidden = true;
        wrapper.style.setProperty('display', 'none', 'important');
      } else {
        frame.style.setProperty('display', 'none', 'important');
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
